'use client'
import { useState } from 'react'
import { toast } from 'sonner'

export function useCopy() {
  const [copied, setCopied] = useState<string | null>(null)

  const copy = async (text: string, label = 'Copied to clipboard') => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(text)
      toast.success(label)
      setTimeout(() => setCopied(null), 2000)
    } catch {
      toast.error('Could not copy — select and copy manually')
    }
  }

  return { copy, copied }
}
