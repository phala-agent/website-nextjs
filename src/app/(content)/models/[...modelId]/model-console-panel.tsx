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

function samplesForMode(
  mode: ConsoleMode,
  model: string,
  embeddings: boolean,
): CodeSample[] {
  const endpoint = embeddings ? 'embeddings' : 'chat/completions'
  const pythonRequest = embeddings
    ? `response = client.embeddings.create(
    model=MODEL,
    input="RedPill protects model calls with hardware TEE",
)

print(response.data[0].embedding[:8])`
    : `response = client.chat.completions.create(
    model=MODEL,
    messages=[{"role": "user", "content": "Run this privately."}],
)

print(response.id)
print(response.choices[0].message.content)`
  const javascriptRequest = embeddings
    ? `const response = await openai.embeddings.create({
  model: MODEL,
  input: "RedPill protects model calls with hardware TEE",
})

console.log(response.data[0].embedding.slice(0, 8))`
    : `const response = await openai.chat.completions.create({
  model: MODEL,
  messages: [{ role: "user", content: "Run this privately." }],
})

console.log(response.id)
console.log(response.choices[0].message.content)`
  const curlBody = embeddings
    ? `{
    "model": "${model}",
    "input": "RedPill protects model calls with hardware TEE"
  }`
    : `{
    "model": "${model}",
    "messages": [
      { "role": "user", "content": "Run this privately." }
    ]
  }`

  if (mode === 'verify' && embeddings) {
    return [
      {
        language: 'python',
        label: 'Python',
        syntax: 'python',
        install: 'pip install requests',
        code: `import os
import secrets
import requests

MODEL = "${model}"
API_KEY = os.environ["REDPILL_API_KEY"]

nonce = secrets.token_hex(32)
attestation = requests.get(
    "https://api.redpill.ai/v1/attestation/report",
    params={"model": MODEL, "nonce": nonce},
    headers={"Authorization": f"Bearer {API_KEY}"},
).json()

print(attestation.get("signing_address"))
print(attestation.get("request_nonce"))`,
      },
      {
        language: 'javascript',
        label: 'Javascript',
        syntax: 'javascript',
        code: `import { randomBytes } from "node:crypto"

const MODEL = "${model}"
const API_KEY = process.env.REDPILL_API_KEY

const nonce = randomBytes(32).toString("hex")
const url = new URL("https://api.redpill.ai/v1/attestation/report")
url.searchParams.set("model", MODEL)
url.searchParams.set("nonce", nonce)

const attestation = await fetch(url, {
  headers: { Authorization: \`Bearer \${API_KEY}\` },
}).then((res) => res.json())

const reportNonce =
  attestation.request_nonce ??
  attestation.gateway_attestation?.request_nonce ??
  attestation.nonce

if (reportNonce && reportNonce !== nonce) {
  throw new Error("Nonce mismatch")
}

console.log(attestation.gateway_attestation ?? attestation)`,
      },
      {
        language: 'curl',
        label: 'curl',
        syntax: 'bash',
        code: `NONCE=$(openssl rand -hex 32)

curl "https://api.redpill.ai/v1/attestation/report?model=${model}&nonce=$NONCE" \\
  -H "Authorization: Bearer $REDPILL_API_KEY"`,
      },
    ]
  }

  if (mode === 'verify') {
    return [
      {
        language: 'python',
        label: 'Python',
        syntax: 'python',
        install: 'pip install openai requests',
        code: `import os
import secrets
import requests
from openai import OpenAI

MODEL = "${model}"
API_KEY = os.environ["REDPILL_API_KEY"]

client = OpenAI(
    base_url="https://api.redpill.ai/v1",
    api_key=API_KEY,
)

response = client.chat.completions.create(
    model=MODEL,
    messages=[{"role": "user", "content": "Run this privately."}],
)

signature = requests.get(
    f"https://api.redpill.ai/v1/signature/{response.id}",
    params={"model": MODEL},
    headers={"Authorization": f"Bearer {API_KEY}"},
).json()

nonce = secrets.token_hex(32)
signing_address = signature.get("signing_address")
if not signing_address:
    raise RuntimeError("Signature response did not include signing_address")

attestation = requests.get(
    "https://api.redpill.ai/v1/attestation/report",
    params={
        "model": MODEL,
        "nonce": nonce,
        "signing_address": signing_address,
    },
    headers={"Authorization": f"Bearer {API_KEY}"},
).json()

report_nonce = (
    attestation.get("request_nonce")
    or attestation.get("gateway_attestation", {}).get("request_nonce")
    or attestation.get("nonce")
)
if report_nonce and report_nonce != nonce:
    raise RuntimeError("Nonce mismatch")

print("request:", response.id)
print("signer:", signing_address)
print("signature:", signature["signature"][:18] + "...")
print("attested:", bool(attestation))`,
      },
      {
        language: 'javascript',
        label: 'Javascript',
        syntax: 'javascript',
        install: 'npm install openai',
        code: `import OpenAI from "openai"
import { randomBytes } from "node:crypto"

const MODEL = "${model}"
const API_KEY = process.env.REDPILL_API_KEY

const openai = new OpenAI({
  baseURL: "https://api.redpill.ai/v1",
  apiKey: API_KEY,
})

const response = await openai.chat.completions.create({
  model: MODEL,
  messages: [{ role: "user", content: "Run this privately." }],
})

const signatureUrl = new URL(
  \`https://api.redpill.ai/v1/signature/\${response.id}\`,
)
signatureUrl.searchParams.set("model", MODEL)
const signature = await fetch(signatureUrl, {
  headers: { Authorization: \`Bearer \${API_KEY}\` },
}).then((res) => res.json())

if (!signature.signing_address) {
  throw new Error("Signature response did not include signing_address")
}

const nonce = randomBytes(32).toString("hex")
const attestationUrl = new URL(
  "https://api.redpill.ai/v1/attestation/report",
)
attestationUrl.searchParams.set("model", MODEL)
attestationUrl.searchParams.set("nonce", nonce)
attestationUrl.searchParams.set("signing_address", signature.signing_address)

const attestation = await fetch(attestationUrl, {
  headers: { Authorization: \`Bearer \${API_KEY}\` },
}).then((res) => res.json())

const reportNonce =
  attestation.request_nonce ??
  attestation.gateway_attestation?.request_nonce ??
  attestation.nonce

if (reportNonce && reportNonce !== nonce) {
  throw new Error("Nonce mismatch")
}

console.log(response.id)
console.log(signature.signing_address)
console.log(signature.signature.slice(0, 18) + "...")`,
      },
      {
        language: 'curl',
        label: 'curl',
        syntax: 'bash',
        code: `RESPONSE=$(curl -s https://api.redpill.ai/v1/chat/completions \\
  -H "Authorization: Bearer $REDPILL_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${model}",
    "messages": [{"role": "user", "content": "Run this privately."}]
  }')

REQUEST_ID=$(echo "$RESPONSE" | jq -r ".id")

SIGNATURE=$(curl -s "https://api.redpill.ai/v1/signature/$REQUEST_ID?model=${model}" \\
  -H "Authorization: Bearer $REDPILL_API_KEY")
SIGNING_ADDRESS=$(echo "$SIGNATURE" | jq -r ".signing_address")

NONCE=$(openssl rand -hex 32)
curl "https://api.redpill.ai/v1/attestation/report?model=${model}&nonce=$NONCE&signing_address=$SIGNING_ADDRESS" \\
  -H "Authorization: Bearer $REDPILL_API_KEY"`,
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

BASE_URL = "https://api.redpill.ai/v1"
HEADERS = {
    "Authorization": f"Bearer {os.environ['REDPILL_API_KEY']}",
    "Content-Type": "application/json",
}

MODELS = f"{BASE_URL}/models"
CHAT_COMPLETIONS = f"{BASE_URL}/chat/completions"
EMBEDDINGS = f"{BASE_URL}/embeddings"
SIGNATURE = f"{BASE_URL}/signature/{{request_id}}"
ATTESTATION = f"{BASE_URL}/attestation/report"`,
      },
      {
        language: 'javascript',
        label: 'Javascript',
        syntax: 'javascript',
        code: `const baseURL = "https://api.redpill.ai/v1"
const headers = {
  Authorization: \`Bearer \${process.env.REDPILL_API_KEY}\`,
  "Content-Type": "application/json",
}

const endpoints = {
  models: \`\${baseURL}/models\`,
  chat: \`\${baseURL}/chat/completions\`,
  embeddings: \`\${baseURL}/embeddings\`,
  signature: (id) => \`\${baseURL}/signature/\${id}\`,
  attestation: \`\${baseURL}/attestation/report\`,
}`,
      },
      {
        language: 'curl',
        label: 'curl',
        syntax: 'bash',
        code: `GET /v1/models
Host: api.redpill.ai
Authorization: Bearer $REDPILL_API_KEY

POST /v1/${endpoint}
Host: api.redpill.ai
Authorization: Bearer $REDPILL_API_KEY
Content-Type: application/json

${curlBody}

GET /v1/signature/{request_id}?model=${model}&signing_algo=ecdsa

GET /v1/attestation/report?model=${model}&nonce={64_hex_nonce}&signing_address={address}`,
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
    base_url="https://api.redpill.ai/v1",
    api_key=os.environ["REDPILL_API_KEY"],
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
  baseURL: "https://api.redpill.ai/v1",
  apiKey: process.env.REDPILL_API_KEY,
})

${javascriptRequest}`,
    },
    {
      language: 'curl',
      label: 'curl',
      syntax: 'bash',
      code: `curl https://api.redpill.ai/v1/${endpoint} \\
  -H "Authorization: Bearer $REDPILL_API_KEY" \\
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
                      fontFamily: 'var(--font-mono)',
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
