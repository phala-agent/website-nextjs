import { ConfidentialAICard, type DemoData } from './_shared'

const demo: DemoData = {
  id: 'private-inference',
  label: 'Private Inference',
  title: 'Private Inference on dstack',
  subtitle:
    'Two-hop RA-TLS into a fleet of attested model CVMs — verifiable, no-log by construction',
  accentColor: 'cyan',
  steps: [
    {
      id: 'verify-build',
      title: 'Verify the Build Before Sending One Byte',
      titleUnprotected: 'Trust the Provider',
      description:
        'Client SDK fetches /models from dstack-gateway and pulls each candidate CVM’s TDX quote plus its on-chain compose-hash. dcap-qvl runs locally on the user’s machine: it confirms the gateway’s quote matches a registered no-log gateway build in DstackApp.sol *and* the chosen model CVM’s quote matches the registered no-log serving build for that model. The trust decision is made client-side — Phala is not asked to vouch for itself.',
      descriptionUnprotected:
        'The client trusts the cloud provider’s API endpoint and certificate authority. There is no way to independently verify what software is running, what version, or whether logging is enabled.',
      withConfidentialAI:
        'Client-side verification with dcap-qvl + on-chain reads means the user holds the trust root. The gateway and every model are auditable docker-compose files; the on-chain registration is anchored in Intel’s TDX hardware signature.',
      withoutConfidentialAI:
        'You see a model name in a dropdown. Whether that name corresponds to the binary actually serving you is a leap of faith — and there is no signal at all about logging or telemetry.',
      activeEdges: ['e-client-gateway'],
      activeEdgesUnprotected: ['e-client-gateway'],
    },
    {
      id: 'two-hop-ratls',
      title: 'Two-Hop RA-TLS — The Channel Terminates Inside the CVM',
      titleUnprotected: 'Standard TLS to a Load Balancer',
      description:
        'Client opens RA-TLS to dstack-gateway: the gateway’s X.509 cert embeds its live TDX quote as a custom extension. The client verifies the cert *and* the hardware identity in one handshake — proving the TLS session and the gateway CVM are the same entity (no man-in-the-middle proxy can stand in front). Gateway then opens an inner RA-TLS hop to the chosen model CVM with the same binding. Plaintext exists only in three TDX-isolated memory regions: the user’s machine, the gateway CVM, and the model CVM. Host bus, hypervisor, and Phala operator see ciphertext at every wire.',
      descriptionUnprotected:
        'TLS terminates at the provider’s load balancer or ingress. From there, plaintext travels over the provider’s internal network. There is no cryptographic guarantee that the entity decrypting the TLS session is the entity supposedly running the model.',
      withConfidentialAI:
        'RA-TLS is the same idea as EKM-bound attestation: bind the session key to the hardware quote so a proxy cannot terminate TLS outside the enclave and relay traffic in. Without this binding, "encrypted in transit" is only as strong as the provider’s ingress.',
      withoutConfidentialAI:
        'Standard TLS proves you reached an endpoint with a valid cert. It says nothing about what software runs *behind* that endpoint, or whether your prompt is logged the moment TLS terminates.',
      activeEdges: ['e-client-gateway', 'e-gateway-m2'],
      activeEdgesUnprotected: ['e-client-gateway'],
    },
    {
      id: 'sealed-inference',
      title: 'Inference Inside the Combined CPU + GPU TEE',
      titleUnprotected: 'Inference on Standard GPUs',
      description:
        'vLLM tokenizes the prompt inside the model CVM’s TDX-encrypted CPU memory. Model weights, KV cache, attention math, and intermediate activations live in NVIDIA-Confidential-mode GPU memory (H100 / H200 / Blackwell). The combined CPU + GPU attestation quote includes the GPU’s "Confidential" mode as a measured field, so the client can verify the GPU is not in dev/passthrough mode. A memory dump of the host yields only ciphertext; a compromised hypervisor can schedule the CVM but cannot read its memory.',
      descriptionUnprotected:
        'Inference runs in standard CPU and GPU memory. The hypervisor has full read access to guest memory; the cloud provider, host OS, and any operator with sufficient access can observe the prompt, the weights, and the response.',
      withConfidentialAI:
        'TDX + NVIDIA Confidential Computing means plaintext exists only on the CPU/GPU die itself. The attestation quote proves the GPU mode at boot — not just that the GPU is "an H100" but that it is *running confidentially*.',
      withoutConfidentialAI:
        'Memory dumps, cold-boot attacks, hypervisor compromises, and privileged operators all see runtime state. Hardware "supports TEE" is meaningless if the deployment doesn’t use it.',
      activeEdges: [
        'e-client-gateway',
        'e-gateway-m2',
        'e-gateway-kms',
        'e-m1-kms',
        'e-m2-kms',
        'e-m3-kms',
        'e-kms-policy',
      ],
      activeEdgesUnprotected: ['e-client-gateway'],
    },
    {
      id: 'signed-receipt',
      title: 'Signed Receipt — Independent Proof of the Inner Hop',
      titleUnprotected: 'Response Returned',
      description:
        'Before the response leaves the model CVM, dstack-guest-agent appends a signed receipt: { model_id, prompt_hash, response_hash, app_id, compose_hash, in/out tokens, timestamp }. The signing key is derived deterministically by dstack-kms from (app_id, compose_hash) — it is unique to that exact build and chains to the on-chain DstackApp.sol entry plus Intel’s TDX root. Client verifies the receipt signature locally. The client did not have to trust the gateway to verify the inner hop — the receipt is the inner hop’s independent proof.',
      descriptionUnprotected:
        'Plain HTTP/JSON response. No cryptographic binding between "the model card you saw" and "the binary that actually ran." Provider self-reports the model name; no audit trail.',
      withConfidentialAI:
        'A receipt that the user can verify offline turns "trust me" into a math problem. The signature chains from the model CVM’s per-app key all the way to silicon — no Phala signature in the chain, only the user’s independent verification.',
      withoutConfidentialAI:
        'Whatever the response says it came from is whatever the provider chooses to claim. There is no way to prove the binary, and no way to prove the model was the one advertised.',
      activeEdges: [
        'e-client-gateway',
        'e-gateway-m2',
        'e-gateway-kms',
        'e-m2-kms',
        'e-kms-policy',
        'e-m2-receipt',
      ],
      activeEdgesUnprotected: ['e-client-gateway'],
    },
    {
      id: 'mathematical-no-log',
      title: 'Mathematical No-Collection — Property of the Compose-Hash',
      titleUnprotected: 'Trust the Privacy Policy',
      description:
        'Client matches receipt.compose_hash against the on-chain no-log entry in DstackApp.sol. Anyone can fetch the published compose: it has no /var/log volume mounts, no telemetry sidecar, no outbound S3/GCS/analytics credentials, vLLM is launched with --disable-log-stats. Therefore — by construction, not by promise — the version that ran your prompt physically *cannot* keep it. If a build leaks, anyone can prove it: the compose is public. To kill access globally, remove the compose-hash from DstackApp.sol; the next time any CVM running that build asks dstack-kms for keys, the contract check fails and KMS refuses — across every cluster, with no operator coordination needed.',
      descriptionUnprotected:
        '"Zero retention" is text on a marketing page. There is no way to verify what is logged, where it is sent, or how long it is retained. Revocation, if you ever needed it, is a support ticket.',
      withConfidentialAI:
        'No-log becomes a property of the recipe, not the operator. The compose-hash is the contract; everyone can audit the recipe; KMS enforces the gate. Revocation is on-chain and instant.',
      withoutConfidentialAI:
        'Privacy policies depend on internal controls you cannot inspect. Revocation depends on a sales rep returning your call. Both are non-cryptographic.',
      activeEdges: [
        'e-client-gateway',
        'e-gateway-m2',
        'e-gateway-kms',
        'e-m2-kms',
        'e-kms-policy',
        'e-m2-receipt',
      ],
      activeEdgesUnprotected: ['e-client-gateway'],
    },
  ],
  graph: {
    protected: {
      nodes: [
        {
          id: 'client',
          type: 'client',
          x: 30,
          y: 280,
          data: { activeRequests: 1, label: 'Client + SDK', verifier: true },
        },
        {
          id: 'gateway',
          type: 'gateway',
          x: 260,
          y: 280,
          data: { raTlsBound: true, attestationVerified: true },
        },
        {
          id: 'm1',
          type: 'cvm',
          x: 540,
          y: 80,
          data: {
            id: 'm1',
            label: 'vLLM · Llama 3.1 70B',
            status: 'ready',
            modelLoaded: 'compose 0xa1b2…',
            telemetry: { cpu: 22, gpu: 35, mem: 38 },
            attestationVerified: true,
            computeBadge: 'TDX + H100',
          },
        },
        {
          id: 'm2',
          type: 'cvm',
          x: 540,
          y: 280,
          data: {
            id: 'm2',
            label: 'vLLM · DeepSeek V3',
            status: 'processing',
            modelLoaded: 'compose 0xc3d4…',
            telemetry: { cpu: 55, gpu: 78, mem: 64 },
            attestationVerified: true,
            computeBadge: 'TDX + H200',
          },
        },
        {
          id: 'm3',
          type: 'cvm',
          x: 540,
          y: 480,
          data: {
            id: 'm3',
            label: 'vLLM · Qwen2.5-Coder',
            status: 'ready',
            modelLoaded: 'compose 0xe5f6…',
            telemetry: { cpu: 18, gpu: 28, mem: 32 },
            attestationVerified: true,
            computeBadge: 'TDX + H100',
          },
        },
        {
          id: 'kms',
          type: 'kms',
          x: 260,
          y: 30,
          data: {
            attestedCount: 4,
            keysDistributed: 4,
            label: 'dstack-kms',
          },
        },
        {
          id: 'policy',
          type: 'policyContract',
          x: 260,
          y: 540,
          data: { osImages: 1, apps: 4 },
        },
      ],
      edges: [
        {
          id: 'e-client-gateway',
          source: 'client',
          target: 'gateway',
          color: '#22d3ee',
        },
        {
          id: 'e-gateway-m1',
          source: 'gateway',
          target: 'm1',
          color: '#22d3ee',
        },
        {
          id: 'e-gateway-m2',
          source: 'gateway',
          target: 'm2',
          color: '#22d3ee',
        },
        {
          id: 'e-gateway-m3',
          source: 'gateway',
          target: 'm3',
          color: '#22d3ee',
        },
        {
          id: 'e-gateway-kms',
          source: 'gateway',
          target: 'kms',
          color: '#34d399',
          sourceHandle: 'telemetry',
        },
        {
          id: 'e-m1-kms',
          source: 'm1',
          target: 'kms',
          color: '#34d399',
          sourceHandle: 'kms',
        },
        {
          id: 'e-m2-kms',
          source: 'm2',
          target: 'kms',
          color: '#34d399',
          sourceHandle: 'kms',
        },
        {
          id: 'e-m3-kms',
          source: 'm3',
          target: 'kms',
          color: '#34d399',
          sourceHandle: 'kms',
        },
        {
          id: 'e-kms-policy',
          source: 'kms',
          target: 'policy',
          color: '#fbbf24',
          sourceHandle: 'keys-out',
        },
        {
          id: 'e-m2-receipt',
          source: 'm2',
          target: 'client',
          color: '#fbbf24',
          sourceHandle: 'receipt-out',
        },
      ],
    },
    unprotected: {
      nodes: [
        {
          id: 'client',
          type: 'client',
          x: 30,
          y: 280,
          data: { activeRequests: 1, label: 'Client', verifier: false },
        },
        {
          id: 'gateway',
          type: 'cvm',
          x: 280,
          y: 280,
          data: {
            id: 'gateway',
            label: 'Provider Load Balancer',
            status: 'serving',
            modelLoaded: 'std TLS terminator',
            telemetry: { cpu: 30, gpu: 0, mem: 25 },
            attestationVerified: false,
            computeBadge: 'Standard VM',
          },
        },
      ],
      edges: [
        {
          id: 'e-client-gateway',
          source: 'client',
          target: 'gateway',
          color: '#22d3ee',
        },
      ],
    },
  },
}

export default function PrivateInferenceCard(props: { height?: number }) {
  return <ConfidentialAICard demo={demo} height={props.height} />
}
