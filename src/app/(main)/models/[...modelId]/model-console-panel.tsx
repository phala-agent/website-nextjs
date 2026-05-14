'use client'

import { Box, Check, Code2, Copy, Terminal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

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
        install: 'npm install @redpill-ai/verifier',
        code: `import { verifyModel } from "@redpill-ai/verifier"

const MODEL = "${model}"

const proof = await verifyModel({ model: MODEL })

console.log(proof.verified)
console.log(proof.provider)`,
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
    params={"model": MODEL, "signing_algo": "ecdsa"},
    headers={"Authorization": f"Bearer {API_KEY}"},
).json()

nonce = secrets.token_hex(32)
signing_address = signature.get("signing_address")
params = {"model": MODEL, "nonce": nonce}
if signing_address:
    params["signing_address"] = signing_address

attestation = requests.get(
    "https://api.redpill.ai/v1/attestation/report",
    params=params,
    headers={"Authorization": f"Bearer {API_KEY}"},
).json()

print(signature)
print(attestation.get("request_nonce"))`,
      },
      {
        language: 'javascript',
        label: 'Javascript',
        syntax: 'javascript',
        install: 'npm install openai @redpill-ai/verifier',
        code: `import OpenAI from "openai"
import { verify } from "@redpill-ai/verifier"

const MODEL = "${model}"

const openai = new OpenAI({
  baseURL: "https://api.redpill.ai/v1",
  apiKey: process.env.REDPILL_API_KEY,
})

const response = await openai.chat.completions.create({
  model: MODEL,
  messages: [{ role: "user", content: "Run this privately." }],
})

const proof = await verify(response.id, {
  model: MODEL,
  apiKey: process.env.REDPILL_API_KEY,
})

console.log(proof.verified)
console.log(proof.signingAddress)`,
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

curl "https://api.redpill.ai/v1/signature/$REQUEST_ID?model=${model}&signing_algo=ecdsa" \\
  -H "Authorization: Bearer $REDPILL_API_KEY"

NONCE=$(openssl rand -hex 32)
curl "https://api.redpill.ai/v1/attestation/report?model=${model}&nonce=$NONCE" \\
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
        code: `POST /v1/${endpoint}
Host: api.redpill.ai
Authorization: Bearer $REDPILL_API_KEY
Content-Type: application/json

${curlBody}

GET /v1/signature/{request_id}?model=${model}&signing_algo=ecdsa

GET /v1/attestation/report?model=${model}&nonce={64_hex_nonce}`,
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
              ['code', 'Code', Code2],
              ['verify', 'Verify', Check],
              ['api', 'API', Box],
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
                  aria-label={`Copy ${sample.label} sample`}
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
