import Link from 'next/link'

import { ExaSurface } from '@/components/product/exa-typography'
import Form from './form'

export const metadata = {
  title: 'Contact Us',
  description:
    "Explore Phala's capabilities with a tailored walkthrough focused on your business requirements.",
}

const ContactPage = () => {
  return (
    <ExaSurface className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-background text-foreground">
      <section className="border-border border-b bg-[#f7f8f3] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-[1180px]">
          <p className="exa-kicker font-mono">Contact</p>
          <h1 className="exa-section-title mt-4 max-w-[620px]">
            Talk to Phala.
          </h1>
        </div>
      </section>

      <section className="px-0 py-8 sm:px-8 lg:px-12 lg:py-12">
        <div className="mx-auto grid max-w-[1180px] gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
          <div className="mx-auto hidden w-full max-w-[320px] px-5 sm:px-0 lg:block lg:max-w-none">
            <div className="border border-border bg-[#101310] p-3 text-white sm:p-4">
              <div className="overflow-hidden border border-white/12 bg-black">
                <video
                  className="aspect-[9/16] w-full bg-black object-contain"
                  autoPlay
                  controls
                  loop
                  muted
                  playsInline
                  preload="auto"
                >
                  <source src="/contact/contact-phala.mp4" type="video/mp4" />
                  <track
                    src="/contact/contact-phala.vtt"
                    kind="subtitles"
                    srcLang="en"
                    label="English"
                    default
                  />
                </video>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <p className="text-[18px] leading-tight">
                  Founder welcome video
                </p>
                <p className="font-mono text-[12px] text-primary">16 sec</p>
              </div>
            </div>
          </div>

          <div className="border-border bg-card max-sm:border-y sm:border">
            <div className="sm:p-4">
              <Form />
            </div>
            <p className="border-border border-t px-5 py-4 text-[12px] leading-5 text-muted-foreground [overflow-wrap:anywhere] sm:px-4">
              By submitting, you agree to our{' '}
              <Link href="/terms" className="underline">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </ExaSurface>
  )
}

export default ContactPage
