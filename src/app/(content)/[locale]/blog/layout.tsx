import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import Footer from '@/components/footer'
import { PhalaNavbar4 } from '@/components/navbar4-phala'
import { getLocaleFromPathname } from '@/i18n/config'
import { I18nServerProvider } from '@/i18n/server-provider'

export const metadata: Metadata = {
  title: {
    template: '%s | Phala',
    default: 'Blog | Phala',
  },
}

export default async function LocalizedBlogLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale: localeParam } = await params
  const locale = getLocaleFromPathname(`/${localeParam}`)

  if (!locale) {
    notFound()
  }

  return (
    <I18nServerProvider locale={locale}>
      <PhalaNavbar4 />
      <div className="pt-20">
        {children}
        <Footer />
      </div>
    </I18nServerProvider>
  )
}
