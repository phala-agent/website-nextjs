'use client'

import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'

export function CopyModelId({ modelId }: { modelId: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    await navigator.clipboard.writeText(modelId)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <Button
      aria-label="Copy model ID"
      className="h-9 rounded-none border-border bg-card px-3"
      size="sm"
      variant="outline"
      onClick={copy}
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      Copy
    </Button>
  )
}
