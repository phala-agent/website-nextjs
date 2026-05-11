'use client'

import { FAQ_QUESTIONS } from './data'
import { useSourceT } from '@/i18n/client'

export function FAQSection() {
  const translateSource = useSourceT()

  return (
    <section className="mx-auto w-full max-w-7xl overflow-hidden py-20 md:py-28">
      <div className="container mx-auto">
        <div className="max-w-3xl">
          <p className="cvm-kicker mb-5">{translateSource('FAQ')}</p>
          <h2 className="cvm-section-title mt-4">
            {translateSource('Common questions')}
          </h2>
          <p className="mt-4 text-lg leading-7 text-muted-foreground">
            {translateSource('Everything you need to know about Confidential VM')}
          </p>
        </div>
        <div className="mx-auto mt-14 grid border-border md:grid-cols-2 md:border-l md:border-t">
          {FAQ_QUESTIONS.map((faq, index) => (
            <div
              key={faq.question}
              className="flex gap-4 border-border border-b p-5 md:border-r"
            >
              <span className="flex size-7 shrink-0 items-center justify-center bg-muted font-mono text-sm leading-5 text-muted-foreground">
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg leading-7">
                  {translateSource(faq.question)}
                </h3>
                <p className="text-muted-foreground text-base leading-6">
                  {translateSource(faq.answer)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
