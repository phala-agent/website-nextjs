import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import Footer from '@/components/footer'
import { PhalaNavbar4 } from '@/components/navbar4-phala'
import { defaultLocale } from '@/i18n/config'
import { I18nServerProvider } from '@/i18n/server-provider'

export const metadata: Metadata = {
  title: {
    template: '%s | Phala',
    default: 'Models | Phala',
  },
}

export default function ModelsLayout({ children }: { children: ReactNode }) {
  return (
    <I18nServerProvider locale={defaultLocale}>
      <PhalaNavbar4 />
      <div className="pt-20">
        {children}
        <Footer />
      </div>
    </I18nServerProvider>
  )
}
