import { featureRows } from './data'
import { PageContainer, SectionHeader } from './shared'

export function FeatureSection() {
  return (
    <section className="border-border border-b bg-[#f7f8f3] py-16 md:py-20">
      <PageContainer>
        <SectionHeader
          eyebrow="Why builders use it"
          title="TEE that feels like cloud infrastructure."
          copy="The product promise is simple: keep the security model strong while making the developer path boring: Docker, SDK calls, dashboard state, and proof artifacts."
        />
        <div className="mt-10 grid gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-3">
          {featureRows.map(([title, copy]) => (
            <div key={title} className="min-h-48 bg-background p-5 transition hover:bg-primary">
              <h3 className="text-[25px] leading-none">{title}</h3>
              <p className="mt-5 text-[15px] leading-6 text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  )
}
