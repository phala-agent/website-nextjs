import { faqs } from './data'
import { getLandingI18n } from './i18n'

export async function FAQSection() {
  const { t: translate } = await getLandingI18n()
  const items = faqs.map(([question, answer], index) => [
    translate(`faq.items.${index}.question`, question),
    translate(`faq.items.${index}.answer`, answer),
  ])

  return (
    <section className="border-border border-b bg-background py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-8 text-center">
          <p className="mx-auto mb-4 w-fit rounded-[4px] bg-primary px-2.5 py-1 text-[13px] font-medium">
            {translate('faq.eyebrow', 'FAQ')}
          </p>
          <h2 className="demo-heading demo-section-title">
            {translate('faq.title', 'Common Questions & Answers')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-7 text-muted-foreground">
            {translate(
              'faq.copy',
              'Find out all the essential details about our platform and how it can serve your needs.',
            )}
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {items.map(([question, answer], index) => (
            <div
              className="flex gap-4 border border-border bg-card p-4"
              key={question}
            >
              <span className="demo-mono flex size-7 shrink-0 items-center justify-center bg-muted text-[13px] text-muted-foreground">
                {index + 1}
              </span>
              <div>
                <h3 className="text-[18px] font-medium leading-7">
                  {question}
                </h3>
                <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
                  {answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
