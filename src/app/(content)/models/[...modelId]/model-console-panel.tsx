'use client'

import { Box, Check, Code2, Copy, Terminal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useT } from '@/i18n/client'

type ConsoleMode = 'code' | 'verify' | 'api'
type Language = 'python' | 'javascript' | 'curl'

type CodeSample = {
  language: Language
  label: string
  syntax: 'python' | 'javascript' | 'bash'
  install?: string
  code: string
}

const languageLabels: Record<Language, string> = {
  python: 'Python',
  javascript: 'Javascript',
  curl: 'curl',
}

const PHALA_INFERENCE_BASE_URL = 'https://inference.phala.com/v1'

function samplesForMode(
  mode: ConsoleMode,
  model: string,
  embeddings: boolean,
): CodeSample[] {
  const endpoint = embeddings ? 'embeddings' : 'chat/completions'
  const pythonRequest = embeddings
    ? `response = client.embeddings.create(
    model=MODEL,
    input="Phala keeps inference data inside a confidential runtime.",
    extra_body={"provider": {"aci_verified": True}},
)

print(response.data[0].embedding[:8])`
    : `response = client.chat.completions.create(
    model=MODEL,
    messages=[{"role": "user", "content": "Run this privately."}],
    extra_body={"provider": {"aci_verified": True}},
)

print(response.id)
print(response.choices[0].message.content)`
  const javascriptRequest = embeddings
    ? `const response = await openai.embeddings.create({
  model: MODEL,
  input: "Phala keeps inference data inside a confidential runtime.",
  provider: { aci_verified: true },
})

console.log(response.data[0].embedding.slice(0, 8))`
    : `const response = await openai.chat.completions.create({
  model: MODEL,
  messages: [{ role: "user", content: "Run this privately." }],
  provider: { aci_verified: true },
})

console.log(response.id)
console.log(response.choices[0].message.content)`
  const curlBody = embeddings
    ? `{
    "model": "${model}",
    "input": "Phala keeps inference data inside a confidential runtime.",
    "provider": {"aci_verified": true}
  }`
    : `{
    "model": "${model}",
    "messages": [
      { "role": "user", "content": "Run this privately." }
    ],
    "provider": {"aci_verified": true}
  }`

  if (mode === 'verify' && embeddings) {
    return [
      {
        language: 'python',
        label: 'Python',
        syntax: 'python',
        install: 'pip install requests',
        code: `import os
import hashlib
import json
import secrets
import requests

API_KEY = os.environ["PHALA_API_KEY"]
BASE_URL = "${PHALA_INFERENCE_BASE_URL}"
MODEL = "${model}"

nonce = secrets.token_hex(32)
attestation = requests.get(
    f"{BASE_URL}/aci/attestation",
    params={"nonce": nonce},
    headers={"Authorization": f"Bearer {API_KEY}"},
).json()

body = {
    "model": MODEL,
    "input": "Phala keeps inference data inside a confidential runtime.",
    "provider": {"aci_verified": True},
}
request_bytes = json.dumps(body, separators=(",", ":")).encode()
response = requests.post(
    f"{BASE_URL}/embeddings",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
    },
    data=request_bytes,
)
response.raise_for_status()

receipt_id = response.headers["x-receipt-id"]
receipt = requests.get(
    f"{BASE_URL}/aci/receipts/{receipt_id}",
    headers={"Authorization": f"Bearer {API_KEY}"},
).json()

def event(name):
    return next(e for e in receipt["event_log"] if e["type"] == name)

request_hash = "sha256:" + hashlib.sha256(request_bytes).hexdigest()
response_hash = "sha256:" + hashlib.sha256(response.content).hexdigest()
assert receipt["workload_id"] == attestation["workload_id"]
assert receipt["workload_keyset_digest"] == attestation["workload_keyset_digest"]
assert event("request.received")["body_hash"] == request_hash
assert event("response.returned")["wire_hash"] == response_hash
assert event("upstream.verified")["required"] is True
assert event("upstream.verified")["result"] == "verified"

print(attestation["workload_id"])
print(receipt["receipt_id"])`,
      },
      {
        language: 'javascript',
        label: 'Javascript',
        syntax: 'javascript',
        code: `import { createHash, randomBytes } from "node:crypto"

const API_KEY = process.env.PHALA_API_KEY
const BASE_URL = "${PHALA_INFERENCE_BASE_URL}"
const MODEL = "${model}"

const nonce = randomBytes(32).toString("hex")
const url = new URL(\`\${BASE_URL}/aci/attestation\`)
url.searchParams.set("nonce", nonce)

const attestation = await fetch(url, {
  headers: { Authorization: \`Bearer \${API_KEY}\` },
}).then((res) => res.json())

const requestBody = JSON.stringify({
  model: MODEL,
  input: "Phala keeps inference data inside a confidential runtime.",
  provider: { aci_verified: true },
})
const response = await fetch(\`\${BASE_URL}/embeddings\`, {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${API_KEY}\`,
    "Content-Type": "application/json",
  },
  body: requestBody,
})
const responseBytes = new Uint8Array(await response.arrayBuffer())
const receiptId = response.headers.get("x-receipt-id")
if (!receiptId) throw new Error("missing x-receipt-id")

const receipt = await fetch(\`\${BASE_URL}/aci/receipts/\${receiptId}\`, {
  headers: { Authorization: \`Bearer \${API_KEY}\` },
}).then((res) => res.json())

if (receipt.workload_id !== attestation.workload_id) {
  throw new Error("receipt workload mismatch")
}
if (receipt.workload_keyset_digest !== attestation.workload_keyset_digest) {
  throw new Error("receipt keyset mismatch")
}

const event = (name) => receipt.event_log.find((e) => e.type === name)
const requestHash =
  "sha256:" + createHash("sha256").update(requestBody).digest("hex")
const responseHash =
  "sha256:" + createHash("sha256").update(responseBytes).digest("hex")
if (event("request.received")?.body_hash !== requestHash) {
  throw new Error("request hash mismatch")
}
if (event("response.returned")?.wire_hash !== responseHash) {
  throw new Error("response hash mismatch")
}

const upstream = event("upstream.verified")
if (upstream?.required !== true || upstream.result !== "verified") {
  throw new Error("upstream TEE was not verified")
}

console.log(receipt.receipt_id, upstream.session_id)`,
      },
      {
        language: 'curl',
        label: 'curl',
        syntax: 'bash',
        code: `NONCE=$(openssl rand -hex 32)

curl -s "${PHALA_INFERENCE_BASE_URL}/aci/attestation?nonce=$NONCE" \\
  -H "Authorization: Bearer $PHALA_API_KEY" -o report.json

curl -s "${PHALA_INFERENCE_BASE_URL}/embeddings" -D headers.txt \\
  -H "Authorization: Bearer $PHALA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${model}",
    "input": "Phala keeps inference data inside a confidential runtime.",
    "provider": {"aci_verified": true}
  }' -o response.json

RECEIPT_ID="$(grep -i '^x-receipt-id:' headers.txt | tr -d '\\r' | awk '{print $2}')"

curl -s "${PHALA_INFERENCE_BASE_URL}/aci/receipts/$RECEIPT_ID" \\
  -H "Authorization: Bearer $PHALA_API_KEY" -o receipt.json

jq '.event_log[] | select(.type=="upstream.verified") | {result, required, session_id}' receipt.json`,
      },
    ]
  }

  if (mode === 'verify') {
    return [
      {
        language: 'python',
        label: 'Python',
        syntax: 'python',
        install: 'pip install requests',
        code: `import os
import hashlib
import json
import secrets
import requests

MODEL = "${model}"
API_KEY = os.environ["PHALA_API_KEY"]
BASE_URL = "${PHALA_INFERENCE_BASE_URL}"

nonce = secrets.token_hex(32)
attestation = requests.get(
    f"{BASE_URL}/aci/attestation",
    params={"nonce": nonce},
    headers={"Authorization": f"Bearer {API_KEY}"},
).json()

body = {
    "model": MODEL,
    "messages": [{"role": "user", "content": "Run this privately."}],
    "provider": {"aci_verified": True},
}
request_bytes = json.dumps(body, separators=(",", ":")).encode()
response = requests.post(
    f"{BASE_URL}/chat/completions",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
    },
    data=request_bytes,
)
response.raise_for_status()

receipt_id = response.headers["x-receipt-id"]
receipt = requests.get(
    f"{BASE_URL}/aci/receipts/{receipt_id}",
    headers={"Authorization": f"Bearer {API_KEY}"},
).json()

if receipt["workload_id"] != attestation["workload_id"]:
    raise RuntimeError("Receipt workload mismatch")
if receipt["workload_keyset_digest"] != attestation["workload_keyset_digest"]:
    raise RuntimeError("Receipt keyset mismatch")

upstream = next(
    event for event in receipt["event_log"]
    if event["type"] == "upstream.verified"
)
request_event = next(
    event for event in receipt["event_log"]
    if event["type"] == "request.received"
)
response_event = next(
    event for event in receipt["event_log"]
    if event["type"] == "response.returned"
)
if upstream["required"] is not True or upstream["result"] != "verified":
    raise RuntimeError("Upstream TEE was not verified")
if request_event["body_hash"] != "sha256:" + hashlib.sha256(request_bytes).hexdigest():
    raise RuntimeError("Request hash mismatch")
if response_event["wire_hash"] != "sha256:" + hashlib.sha256(response.content).hexdigest():
    raise RuntimeError("Response hash mismatch")

print("response:", response.json()["id"])
print("receipt:", receipt["receipt_id"])
print("upstream:", upstream["result"])
print("session:", upstream.get("session_id"))`,
      },
      {
        language: 'javascript',
        label: 'Javascript',
        syntax: 'javascript',
        code: `import { createHash, randomBytes } from "node:crypto"

const MODEL = "${model}"
const API_KEY = process.env.PHALA_API_KEY
const BASE_URL = "${PHALA_INFERENCE_BASE_URL}"

const nonce = randomBytes(32).toString("hex")
const attestationUrl = new URL(\`\${BASE_URL}/aci/attestation\`)
attestationUrl.searchParams.set("nonce", nonce)
const attestation = await fetch(attestationUrl, {
  headers: { Authorization: \`Bearer \${API_KEY}\` },
}).then((res) => res.json())

const requestBody = JSON.stringify({
  model: MODEL,
  messages: [{ role: "user", content: "Run this privately." }],
  provider: { aci_verified: true },
})
const response = await fetch(\`\${BASE_URL}/chat/completions\`, {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${API_KEY}\`,
    "Content-Type": "application/json",
  },
  body: requestBody,
})
const responseBytes = new Uint8Array(await response.arrayBuffer())
const responseJson = JSON.parse(new TextDecoder().decode(responseBytes))
const receiptId = response.headers.get("x-receipt-id")
if (!receiptId) throw new Error("missing x-receipt-id")

const receipt = await fetch(\`\${BASE_URL}/aci/receipts/\${receiptId}\`, {
  headers: { Authorization: \`Bearer \${API_KEY}\` },
}).then((res) => res.json())

if (receipt.workload_id !== attestation.workload_id) {
  throw new Error("receipt workload mismatch")
}
if (receipt.workload_keyset_digest !== attestation.workload_keyset_digest) {
  throw new Error("receipt keyset mismatch")
}

const event = (name) => receipt.event_log.find((e) => e.type === name)
const requestHash =
  "sha256:" + createHash("sha256").update(requestBody).digest("hex")
const responseHash =
  "sha256:" + createHash("sha256").update(responseBytes).digest("hex")
if (event("request.received")?.body_hash !== requestHash) {
  throw new Error("request hash mismatch")
}
if (event("response.returned")?.wire_hash !== responseHash) {
  throw new Error("response hash mismatch")
}

const upstream = event("upstream.verified")
if (upstream?.required !== true || upstream.result !== "verified") {
  throw new Error("upstream TEE was not verified")
}

console.log(responseJson.id)
console.log(receipt.receipt_id)
console.log(upstream?.result, upstream?.session_id)`,
      },
      {
        language: 'curl',
        label: 'curl',
        syntax: 'bash',
        code: `NONCE=$(openssl rand -hex 32)
curl -s "${PHALA_INFERENCE_BASE_URL}/aci/attestation?nonce=$NONCE" \\
  -H "Authorization: Bearer $PHALA_API_KEY" -o report.json

curl -s "${PHALA_INFERENCE_BASE_URL}/chat/completions" -D headers.txt \\
  -H "Authorization: Bearer $PHALA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${model}",
    "messages": [{"role": "user", "content": "Run this privately."}],
    "provider": {"aci_verified": true}
  }' -o response.json

RECEIPT_ID="$(grep -i '^x-receipt-id:' headers.txt | tr -d '\\r' | awk '{print $2}')"

curl -s "${PHALA_INFERENCE_BASE_URL}/aci/receipts/$RECEIPT_ID" \\
  -H "Authorization: Bearer $PHALA_API_KEY" -o receipt.json

jq '.event_log[] | select(.type=="upstream.verified") | {result, required, session_id}' receipt.json`,
      },
    ]
  }

  if (mode === 'api') {
    return [
      {
        language: 'python',
        label: 'Python',
        syntax: 'python',
        code: `import os

BASE_URL = "${PHALA_INFERENCE_BASE_URL}"
HEADERS = {
    "Authorization": f"Bearer {os.environ['PHALA_API_KEY']}",
    "Content-Type": "application/json",
}

MODELS = f"{BASE_URL}/models"
CHAT_COMPLETIONS = f"{BASE_URL}/chat/completions"
EMBEDDINGS = f"{BASE_URL}/embeddings"
ATTESTATION = f"{BASE_URL}/aci/attestation?nonce={{nonce}}"
RECEIPT = f"{BASE_URL}/aci/receipts/{{receipt_id}}"
SESSION = f"{BASE_URL}/aci/sessions/{{session_id}}"`,
      },
      {
        language: 'javascript',
        label: 'Javascript',
        syntax: 'javascript',
        code: `const baseURL = "${PHALA_INFERENCE_BASE_URL}"
const headers = {
  Authorization: \`Bearer \${process.env.PHALA_API_KEY}\`,
  "Content-Type": "application/json",
}

const endpoints = {
  models: \`\${baseURL}/models\`,
  chat: \`\${baseURL}/chat/completions\`,
  embeddings: \`\${baseURL}/embeddings\`,
  attestation: (nonce) => \`\${baseURL}/aci/attestation?nonce=\${nonce}\`,
  receipt: (id) => \`\${baseURL}/aci/receipts/\${id}\`,
  session: (id) => \`\${baseURL}/aci/sessions/\${id}\`,
}`,
      },
      {
        language: 'curl',
        label: 'curl',
        syntax: 'bash',
        code: `GET /v1/models
Host: inference.phala.com
Authorization: Bearer $PHALA_API_KEY

POST /v1/${endpoint}
Host: inference.phala.com
Authorization: Bearer $PHALA_API_KEY
Content-Type: application/json

${curlBody}

GET /v1/aci/attestation?nonce={fresh_hex_nonce}

GET /v1/aci/receipts/{receipt_id}

GET /v1/aci/sessions/{session_id}`,
      },
    ]
  }

  return [
    {
      language: 'python',
      label: 'Python',
      syntax: 'python',
      install: 'pip install openai',
      code: `from openai import OpenAI
import os

MODEL = "${model}"

client = OpenAI(
    base_url="${PHALA_INFERENCE_BASE_URL}",
    api_key=os.environ["PHALA_API_KEY"],
)

${pythonRequest}`,
    },
    {
      language: 'javascript',
      label: 'Javascript',
      syntax: 'javascript',
      install: 'npm install openai',
      code: `import OpenAI from "openai"

const MODEL = "${model}"

const openai = new OpenAI({
  baseURL: "${PHALA_INFERENCE_BASE_URL}",
  apiKey: process.env.PHALA_API_KEY,
})

${javascriptRequest}`,
    },
    {
      language: 'curl',
      label: 'curl',
      syntax: 'bash',
      code: `curl ${PHALA_INFERENCE_BASE_URL}/${endpoint} \\
  -H "Authorization: Bearer $PHALA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '${curlBody}'`,
    },
  ]
}

export function ModelConsolePanel({
  model,
  embeddings = false,
}: {
  model: string
  embeddings?: boolean
}) {
  const translate = useT()
  const [mode, setMode] = useState<ConsoleMode>('code')
  const [language, setLanguage] = useState<Language>('python')
  const [copied, setCopied] = useState(false)
  const samples = useMemo(
    () => samplesForMode(mode, model, embeddings),
    [embeddings, mode, model],
  )
  const activeSample =
    samples.find((sample) => sample.language === language) ?? samples[0]

  async function copy() {
    if (!activeSample) return
    await navigator.clipboard.writeText(activeSample.code)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <div className="flex min-h-[560px] overflow-hidden border border-base-800 bg-[#121412] text-base-50 lg:h-[calc(100vh-150px)]">
      <Tabs
        value={mode}
        onValueChange={(value) => setMode(value as ConsoleMode)}
        className="flex min-h-0 w-full flex-col"
      >
        <div className="border-base-800 border-b bg-[#0d0f0e]">
          <TabsList className="h-auto justify-start rounded-none bg-transparent p-2.5">
            {[
              ['code', translate('modelDetail.console.code', 'Code'), Code2],
              [
                'verify',
                translate('modelDetail.console.verify', 'Verify'),
                Check,
              ],
              ['api', translate('modelDetail.console.api', 'API'), Box],
            ].map(([value, label, Icon]) => {
              const ConsoleIcon = Icon as typeof Code2
              return (
                <TabsTrigger
                  key={value as string}
                  value={value as string}
                  className="h-9 rounded-[4px] border border-transparent px-2.5 text-[14px] font-medium text-base-300 data-[state=active]:border-[#234953] data-[state=active]:bg-[#17313a] data-[state=active]:text-[#77e6ff]"
                >
                  <ConsoleIcon className="size-4" />
                  {label as string}
                </TabsTrigger>
              )
            })}
          </TabsList>
        </div>

        <div className="border-base-800 border-b bg-[#0d0f0e]">
          <div className="flex flex-wrap items-center gap-5 px-4">
            {samples.map((sample) => (
              <button
                key={sample.language}
                type="button"
                onClick={() => setLanguage(sample.language)}
                className={`relative h-12 font-medium text-[15px] transition ${
                  language === sample.language
                    ? 'text-base-50 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#2ca7ff]'
                    : 'text-base-500 hover:text-base-300'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {sample.language === 'python' ? (
                    <Terminal className="size-4" />
                  ) : null}
                  {languageLabels[sample.language]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {samples.map((sample) => (
          <TabsContent
            key={`${mode}-${sample.language}`}
            value={mode}
            className={`m-0 min-h-0 flex-1 overflow-hidden ${
              language === sample.language ? 'block' : 'hidden'
            }`}
          >
            <div className="flex h-full flex-col p-3.5">
              {sample.install ? (
                <div className="mb-3.5 rounded-[4px] bg-[#1b1d1b] px-3.5 py-2.5 font-mono text-[13px] text-base-200">
                  <span className="text-base-500">$ </span>
                  {sample.install}
                </div>
              ) : null}

              <div className="relative min-h-0 flex-1 overflow-hidden rounded-[4px] bg-[#191b19]">
                <Button
                  aria-label={translate(
                    'modelDetail.console.copySample',
                    `Copy ${sample.label} sample`,
                  )}
                  className="absolute right-3 top-3 z-10 h-8 border-0 bg-[#0d0f0e] px-2.5 text-base-300 hover:bg-[#17313a] hover:text-[#77e6ff]"
                  size="sm"
                  variant="outline"
                  onClick={copy}
                >
                  {copied ? (
                    <Check className="size-4" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </Button>
                <SyntaxHighlighter
                  language={sample.syntax}
                  style={oneDark}
                  showLineNumbers
                  customStyle={{
                    height: '100%',
                    margin: 0,
                    padding: '20px 56px 20px 18px',
                    background: '#191b19',
                    fontSize: 13,
                    lineHeight: 1.68,
                  }}
                  lineNumberStyle={{
                    color: '#8a8f87',
                    minWidth: '2em',
                    paddingRight: 14,
                  }}
                  codeTagProps={{
                    style: {
                      fontFamily: 'var(--v3-mono)',
                    },
                  }}
                >
                  {sample.code}
                </SyntaxHighlighter>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
