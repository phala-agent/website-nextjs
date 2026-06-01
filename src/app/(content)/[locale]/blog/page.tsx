import { notFound } from 'next/navigation'

import {
  getLocaleFromPathname,
  type Locale,
  localeEntries,
} from '@/i18n/config'
import { BlogIndexPage, generateBlogMetadata } from '../../blog/blog-page'

export const revalidate = 3600
export const dynamicParams = false

export function generateStaticParams() {
  return localeEntries
    .filter((entry) => entry.prefix)
    .map((entry) => ({ locale: entry.prefix }))
}

function getLocaleParam(localeParam: string): Locale {
  const locale = getLocaleFromPathname(`/${localeParam}`)

  if (!locale) {
    notFound()
  }

  return locale
}

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  return generateBlogMetadata(getLocaleParam(locale))
}

export default async function LocalizedBlogPage({ params }: Props) {
  const { locale } = await params
  return <BlogIndexPage locale={getLocaleParam(locale)} />
}
