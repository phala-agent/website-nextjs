'use client'

import { useEffect, useState } from 'react'

export function canCreateWebGLContext() {
  if (typeof window === 'undefined') return false

  try {
    const canvas = document.createElement('canvas')
    const context =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext('experimental-webgl', {
        failIfMajorPerformanceCaveat: true,
      })

    if (context && 'getExtension' in context) {
      const looseContext =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')
      return Boolean(looseContext)
    }

    return false
  } catch {
    return false
  }
}

export function useWebGLSupport() {
  const [supported, setSupported] = useState<boolean | null>(null)

  useEffect(() => {
    setSupported(canCreateWebGLContext())
  }, [])

  return supported
}
