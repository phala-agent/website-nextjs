---
name: verify-attestation
description: |
  Verify a Phala Cloud TEE attestation end-to-end — Intel TDX quote
  to Intel root, NVIDIA GPU quote to NVIDIA root, report-data binding
  the signing key + nonce, OS image hash to dstack-os reproducible
  build, compose-hash to expected app, and Sigstore provenance for
  container images. Use this whenever a user asks "how do I verify
  this is really running in TEE?"
---

# Verify TEE Attestation

The hardware-rooted proof flow that other skills reference. Every step gives a separate cryptographic guarantee — together they prove a Phala Cloud workload is running on genuine TEE hardware with the exact code you registered.

## Operations

| User says | Operation |
|---|---|
| "is this really in TEE?", "verify the CVM" | **Quick Check** |
| "verify the GPU TEE", "NVIDIA quote" | **Verify NVIDIA GPU** |
| "verify the TDX quote", "Intel root" | **Verify Intel TDX** |
| "fresh nonce", "replay attack" | **Nonce Binding** |
| "OS image hash", "reproducible build" | **OS Image Verification** |
| "compose-hash matches", "exact code running" | **Compose Manifest** |
| "verify the response signature" | **Verify Signature** |
| "offline verifier", "no internet" | **Offline Verification** |

> **Authoritative doc:** [docs.phala.com/phala-cloud/confidential-ai/verify](https://docs.phala.com/phala-cloud/confidential-ai/verify) is the source of truth. This skill summarizes it as runnable steps.

---

## Quick Check

If you just want to confirm "yes, this CVM is running in TEE":

```bash
# Summary
phala cvms attestation my-app

# Full JSON (for programmatic verification)
phala cvms attestation my-app --json > attestation.json
```

The summary should report `is_online: true`, `is_public: true`, and `error: null`. The JSON contains `app_certificates[0].quote` — a hex-encoded TDX quote that's the basis for everything else below.

For inference (hosted Confidential AI API), use the per-request flow:

```bash
BASE=https://inference.phala.com
NONCE=$(openssl rand -hex 16)

curl "$BASE/v1/aci/attestation?nonce=$NONCE" \
  -H "Authorization: Bearer $CONFIDENTIAL_AI_KEY" > report.json
```

The response is the ACI gateway attestation report. It includes `workload_id`,
`workload_keyset_digest`, `attestation.report_data`,
`attestation.workload_keyset`, and `attestation.evidence.quote`.

---

## Why every step

| Risk | Step that catches it |
|---|---|
| Replayed attestation from old/compromised hardware | **Nonce binding** — fresh per request |
| Counterfeit CPU pretending to be Intel TDX | **Verify Intel TDX** via DCAP / Phala verify endpoint |
| Counterfeit GPU pretending to be H100/H200 | **Verify NVIDIA** via NRAS |
| Signing key not actually inside the TEE | **Report-data binding** — first 32 bytes of `reportdata` = signing key |
| Operator swapped your code post-boot | **Compose manifest hash** — `mr_config` includes compose-hash |
| Operator swapped the OS image | **OS image hash** — matches dstack-os reproducible build |
| Container image swapped at registry | **Sigstore provenance** — built from expected source |

Skip any step → that risk is unguarded.

---

## Nonce Binding

Generate a fresh 32-byte nonce per attestation request. The TEE embeds this nonce into the report — replayed quotes won't match.

```python
import secrets
request_nonce = secrets.token_hex(32)   # 64 hex chars
```

Pass the nonce when you fetch the attestation report:

```python
import requests
report = requests.get(
    "https://inference.phala.com/v1/aci/attestation",
    params={"nonce": request_nonce},
    headers={"Authorization": f"Bearer {api_key}"},
).json()
```

For app-CVM attestation (not hosted-API), the nonce is bound at handshake time via RA-TLS, and you verify by extracting `report_data` from the TLS cert's TDX-quote extension.

---

## Verify NVIDIA GPU

Only NVIDIA can confirm their hardware is genuine — secret keys baked into each chip at manufacturing.

```python
import json, base64, requests

gpu_payload = json.loads(report["nvidia_payload"])
assert gpu_payload["nonce"].lower() == request_nonce.lower()    # check fresh

# Send to NVIDIA Remote Attestation Service (NRAS)
r = requests.post("https://nras.attestation.nvidia.com/v3/attest/gpu", json=gpu_payload)
result = r.json()

# Decode the JWT verdict
jwt_token = result[0][1]
payload_b64 = jwt_token.split(".")[1]
padded = payload_b64 + "=" * ((4 - len(payload_b64) % 4) % 4)
verdict = json.loads(base64.urlsafe_b64decode(padded))

assert verdict["x-nvidia-overall-att-result"] is True
```

A passing NRAS verdict means the GPU silicon is genuine NVIDIA, the firmware is signed, and Confidential Compute mode is active.

---

## Verify Intel TDX

Two paths — an online verifier service (easy) or local DCAP verification (offline).

### Online (Phala verifier)

```python
intel_result = requests.post(
    "https://cloud-api.phala.com/api/v1/attestations/verify",
    json={"hex": report["intel_quote"]},
).json()

assert intel_result["quote"]["verified"] is True
```

### Offline (DCAP)

Use [`dcap-qvl`](https://github.com/Phala-Network/dcap-qvl) — Phala's open-source DCAP quote verifier:

```bash
cargo install --git https://github.com/Phala-Network/dcap-qvl
echo "$INTEL_QUOTE_HEX" | xxd -r -p > quote.bin
dcap-qvl verify quote.bin
```

This chains to Intel's PCS root cert, no network call to Phala.

For an interactive sanity check without code, paste the hex `intel_quote` into the [TEE Attestation Explorer](https://proof.t16z.com/) — it decodes the quote and shows TDX version + security features.

---

## Report-Data Binding

The TDX quote's `reportdata` field is application-provided data covered by hardware attestation. For ACI, Phala binds a SHA-256 digest of the canonical attestation statement into that report data:

```json
{
  "purpose": "aci.report_data.v1",
  "workload_id": "sha256:...",
  "workload_keyset_digest": "sha256:...",
  "nonce": "fresh-client-nonce"
}
```

For hosted Confidential AI, verify the quote report data matches the `attestation.report_data` value returned by `/v1/aci/attestation`, then recompute the same digest from the report fields you rely on:

```python
import hashlib

# Use RFC 8785 / JCS canonical JSON here, not ordinary json.dumps.
statement = jcs({
    "purpose": "aci.report_data.v1",
    "workload_id": report["workload_id"],
    "workload_keyset_digest": report["workload_keyset_digest"],
    "nonce": request_nonce,
})
expected_report_data = hashlib.sha256(statement).hexdigest()

assert report["attestation"]["report_data"] == expected_report_data
assert quote_report_data_from_verified_quote == expected_report_data
```

This proves: (1) the ACI workload identity and receipt-verification keyset are bound into hardware-attested report data; (2) the attestation is fresh because it contains your unique nonce; (3) receipts you verify under that keyset belong to this attested gateway workload.

---

## OS Image Verification

Verify the operating system the CVM booted is the dstack-os reproducible build, not a tampered image.

The TDX `mrtd` and `rtmr0..3` measurements are folded into the quote at boot. Compare them against the expected values from [meta-dstack reproducible builds](https://github.com/Dstack-TEE/meta-dstack#reproducible-build-the-guest-image):

```bash
tar -xzf dstack-0.5.5.tar.gz
cat dstack-0.5.5/digest.txt
# 0b327bcd642788b0517de3ff46d31ebd3847b6c64ea40bacde268bb9f1c8ec83
```

Then in the verification code, follow the [`osVerification.ts`](https://github.com/Phala-Network/dstack-verifier/blob/95689c41/src/verification/osVerification.ts#L13-L27) pattern from `dstack-verifier` to compute and compare TCB measurements against the digest above.

If even one byte of the OS image differs, the measurements won't match.

---

## Compose Manifest

Verify the running CVM's `app_compose.json` hash matches the registered `compose-hash`. This is what proves "the code I see is the code that's running".

```python
from hashlib import sha256, json

tcb_info = report["info"]["tcb_info"]
if isinstance(tcb_info, str):
    tcb_info = json.loads(tcb_info)

app_compose = tcb_info["app_compose"]
compose_hash = sha256(app_compose.encode()).hexdigest()

# `mr_config` field of TDX quote includes the compose hash, prefixed with "0x01"
mr_config = intel_result["quote"]["body"]["mrconfig"]
expected = "0x01" + compose_hash
assert mr_config.lower().startswith(expected.lower())

# Optional: print the actual docker-compose so the user can review
docker_compose = json.loads(app_compose)["docker_compose_file"]
print(docker_compose)
```

This proves the CVM booted with exactly the docker-compose you registered. Operator can't swap services, change images, or inject env vars after boot.

---

## Sigstore Provenance

Verify each container image in the compose was built from a known source repo (not a backdoor pushed to the registry).

```python
import re, requests

digests = set(re.findall(r'@sha256:([0-9a-f]{64})', docker_compose))

for digest in digests:
    sigstore_url = f"https://search.sigstore.dev/?hash=sha256:{digest}"
    r = requests.head(sigstore_url, timeout=10)
    if r.status_code < 400:
        print(f"✓ {sigstore_url}")
    else:
        print(f"✗ {sigstore_url} (HTTP {r.status_code})")
```

A passing Sigstore link lets the user open the URL and confirm the image was built from the expected GitHub repo, with the expected workflow, by the expected actor. If a digest has no Sigstore record, the user must trust the registry directly — flag this in your verifier UI.

---

## Verify Receipt

Once you've verified the gateway attestation report, verify the ACI receipt from
the Confidential AI API response. Every response carries `x-receipt-id`.

```bash
curl -s -D headers.txt "https://inference.phala.com/v1/chat/completions" \
  -H "Authorization: Bearer $CONFIDENTIAL_AI_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"openai/gpt-oss-20b",
       "messages":[{"role":"user","content":"Hello"}],
       "provider":{"aci_verified":true}}' \
  -o response.json

RECEIPT_ID="$(grep -i '^x-receipt-id:' headers.txt | tr -d '\r' | awk '{print $2}')"

curl -s "https://inference.phala.com/v1/aci/receipts/$RECEIPT_ID" \
  -H "Authorization: Bearer $CONFIDENTIAL_AI_KEY" > receipt.json
```

Check that:

1. `receipt.workload_id` and `receipt.workload_keyset_digest` match the report.
2. `receipt.signature` verifies under `attestation.workload_keyset.receipt_signing_keys`.
3. `response.returned.wire_hash` matches the exact response bytes you received.
4. `upstream.verified.result` is `verified`, `required` is `true`, and `session_id` is present.

This is the final link: the response YOU received is bound to the verified
gateway and to the attested upstream session that served it.

---

## Offline Verification

If you can't reach Phala's verify endpoint or NRAS:

| Step | Offline tool |
|---|---|
| Verify Intel TDX quote | [`dcap-qvl`](https://github.com/Phala-Network/dcap-qvl) — chains to Intel PCS root |
| Verify NVIDIA GPU quote | [`nvattest-verifier`](https://github.com/NVIDIA/nvtrust) — NVIDIA's local verifier (chains to NVIDIA root) |
| Verify OS image hash | Compare against `digest.txt` from [meta-dstack release tarball](https://github.com/Dstack-TEE/meta-dstack/releases) |
| Verify compose-hash | sha256 the app_compose JSON locally; check against `mr_config` byte for byte |
| Verify Sigstore record | `cosign verify --certificate-identity-regexp '...' --certificate-oidc-issuer 'https://token.actions.githubusercontent.com' <image>` |

End-to-end offline: clone [Phala-Network/dstack-verifier](https://github.com/Phala-Network/dstack-verifier), feed it `attestation.json`, get a single PASS/FAIL.

---

## Reference: minimal end-to-end (Python)

```python
# Full flow — verify Confidential AI response artifacts at a high level
import hashlib, json, os, secrets, requests

api_key = os.environ["CONFIDENTIAL_AI_KEY"]
base = "https://inference.phala.com"
model = "openai/gpt-oss-20b"

# 1. Fresh nonce
nonce = secrets.token_hex(16)

# 2. Get gateway attestation report
report = requests.get(
    f"{base}/v1/aci/attestation",
    params={"nonce": nonce},
    headers={"Authorization": f"Bearer {api_key}"},
).json()

# 3. Send an attested-routing request
body = {
    "model": model,
    "messages": [{"role": "user", "content": "Hello"}],
    "provider": {"aci_verified": True},
}
request_bytes = json.dumps(body, separators=(",", ":")).encode()
response = requests.post(
    f"{base}/v1/chat/completions",
    headers={
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    },
    data=request_bytes,
)
response.raise_for_status()

# 4. Fetch receipt
receipt = requests.get(
    f"{base}/v1/aci/receipts/{response.headers['x-receipt-id']}",
    headers={"Authorization": f"Bearer {api_key}"},
).json()

assert receipt["workload_id"] == report["workload_id"]
assert receipt["workload_keyset_digest"] == report["workload_keyset_digest"]

events = {event["type"]: event for event in receipt["event_log"]}
assert events["request.received"]["body_hash"] == "sha256:" + hashlib.sha256(request_bytes).hexdigest()
assert events["response.returned"]["wire_hash"] == "sha256:" + hashlib.sha256(response.content).hexdigest()
assert events["upstream.verified"]["required"] is True
assert events["upstream.verified"]["result"] == "verified"

print("ARTIFACTS MATCH — verify receipt.signature and the TDX quote under your policy.")
```

A complete verifier must also validate the TDX quote, report-data binding,
keyset endorsement, receipt signature, and source-provenance policy.
