'use client'

import { useEffect, useMemo } from 'react'

import { defaultLocale } from '@/i18n/config'
import { useLocale, useSourceTranslations } from '@/i18n/client'

const skippedSubtreeSelector = [
  'script',
  'style',
  'template',
  'noscript',
  'code',
  'pre',
  'kbd',
  'samp',
  'svg',
  'canvas',
  '[data-lingo-skip]',
  '[translate="no"]',
  '.notranslate',
].join(',')

const translatableAttributes = [
  'aria-label',
  'alt',
  'placeholder',
  'title',
] as const

function normalizeText(value: string): string {
  return value.replace(/\s+/g, ' ').trim()
}

function createRuntimeTranslator(sourceTranslations: Record<string, string>) {
  const normalizedTranslations = new Map<string, string>()

  for (const [source, translated] of Object.entries(sourceTranslations)) {
    normalizedTranslations.set(normalizeText(source), translated)
  }

  return function translate(value: string): string | null {
    if (!value.trim()) {
      return null
    }

    const exact = sourceTranslations[value]

    if (exact) {
      return exact
    }

    const leading = value.match(/^\s*/)?.[0] ?? ''
    const trailing = value.match(/\s*$/)?.[0] ?? ''
    const normalized = normalizeText(value)
    const translated = normalizedTranslations.get(normalized)

    return translated ? `${leading}${translated}${trailing}` : null
  }
}

function shouldSkipSubtree(node: Node): boolean {
  const parent =
    node.nodeType === Node.ELEMENT_NODE
      ? (node as Element)
      : node.parentElement

  return Boolean(parent?.closest(skippedSubtreeSelector))
}

function translateAttributes(
  element: Element,
  translate: (value: string) => string | null,
) {
  for (const attribute of translatableAttributes) {
    const value = element.getAttribute(attribute)
    const translated = value ? translate(value) : null

    if (translated && translated !== value) {
      element.setAttribute(attribute, translated)
    }
  }
}

function translateLeafText(
  element: Element,
  translate: (value: string) => string | null,
) {
  if (element.childElementCount > 0) {
    return
  }

  const value = element.textContent
  const translated = value ? translate(value) : null

  if (translated && translated !== value) {
    element.textContent = translated
  }
}

function translateElement(
  root: Node,
  translate: (value: string) => string | null,
) {
  if (shouldSkipSubtree(root)) {
    return
  }

  if (root.nodeType === Node.ELEMENT_NODE) {
    const element = root as Element
    translateAttributes(element, translate)
    translateLeafText(element, translate)
  }

  if (root.nodeType === Node.TEXT_NODE) {
    const translated = translate(root.nodeValue ?? '')

    if (translated && translated !== root.nodeValue) {
      root.nodeValue = translated
    }

    return
  }

  const documentRoot =
    root.nodeType === Node.DOCUMENT_NODE
      ? (root as Document)
      : root.ownerDocument

  if (!documentRoot) {
    return
  }

  const walker = documentRoot.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return shouldSkipSubtree(node)
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT
    },
  })

  let current = walker.nextNode()

  while (current) {
    const translated = translate(current.nodeValue ?? '')

    if (translated && translated !== current.nodeValue) {
      current.nodeValue = translated
    }

    current = walker.nextNode()
  }

  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) {
    return
  }

  const scope = root as ParentNode

  for (const element of scope.querySelectorAll<HTMLElement>('*')) {
    if (element.closest(skippedSubtreeSelector)) {
      continue
    }

    translateAttributes(element, translate)
    translateLeafText(element, translate)
  }
}

export function RuntimeTranslationBridge() {
  const locale = useLocale()
  const sourceTranslations = useSourceTranslations()
  const translate = useMemo(
    () => createRuntimeTranslator(sourceTranslations),
    [sourceTranslations],
  )

  useEffect(() => {
    if (locale === defaultLocale || !Object.keys(sourceTranslations).length) {
      return
    }

    translateElement(document.body, translate)

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === 'characterData') {
          translateElement(mutation.target, translate)
          continue
        }

        if (mutation.type === 'attributes') {
          translateElement(mutation.target, translate)
          continue
        }

        for (const node of mutation.addedNodes) {
          translateElement(node, translate)
        }
      }
    })

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...translatableAttributes],
    })

    return () => observer.disconnect()
  }, [locale, sourceTranslations, translate])

  return null
}
