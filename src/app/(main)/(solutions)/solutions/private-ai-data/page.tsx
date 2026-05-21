import type { Metadata } from 'next'

import { ExaSurface } from '@/components/product/exa-typography'
import { FinalCta } from '@/components/product/solution-blocks'
import { makeMetadata } from '@/lib/metadata'
import { DATA_COANALYSIS_PROMPT } from '@/lib/skills'
import ForEnterprises from '@/app/(main)/confidential-ai-models/for-enterprises'
import PrivateAIDataCard from '@/components/solutions/confidential-flow/private-ai-data-card'
import { HowItWorksSection } from '@/components/solutions/confidential-flow/how-it-works-section'
import { getRequestLocale, getSourceT } from '@/i18n/server'
import { privateAIDataContent } from './content'
import { CohortDirectory } from './sections/cohorts'
import { DataDeployModes } from './sections/deploy-modes'
import { DataHero } from './sections/hero'
import { DataProof } from './sections/proof'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('solutionsPrivateAiData', {
    title: privateAIDataContent.seo.title,
    description: privateAIDataContent.seo.description,
    keywords: privateAIDataContent.seo.keywords,
    extra: {
      openGraph: {
        title: privateAIDataContent.seo.title,
        description: privateAIDataContent.seo.description,
        type: 'website',
        url: 'https://phala.com/solutions/private-ai-data',
      },
      twitter: {
        card: 'summary_large_image',
        title: privateAIDataContent.seo.title,
        description: privateAIDataContent.seo.description,
      },
    },
  })
}

function generateFAQSchema(translateSource: (fallback: string) => string) {
  const allFAQs = privateAIDataContent.faqs.flatMap((cat) => cat.items)
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allFAQs.map((faq) => ({
      '@type': 'Question',
      name: translateSource(faq.question),
      acceptedAnswer: {
        '@type': 'Answer',
        text: translateSource(faq.answer),
      },
    })),
  }
}

export default async function PrivateAIDataPage() {
  const translateSource = getSourceT(await getRequestLocale())

  return (
    <ExaSurface>
      <script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateFAQSchema(translateSource)),
        }}
      />

      {/* 1. Hero */}
      <DataHero />

      {/* 2. Use cases — Notion-style cohort directory */}
      <CohortDirectory />

      {/* 3. How it works — interactive React Flow card */}
      <HowItWorksSection
        title="Walk a compute-to-data run end to end."
        subtitle="Toggle dstack off to see the central pipeline regain row-level access."
      >
        <PrivateAIDataCard />
      </HowItWorksSection>

      {/* 4. Feature list — 4 deploy modes + 2 major features */}
      <DataDeployModes />

      {/* 5. Case study + compliance */}
      <DataProof />

      {/* 6. Other AI solutions cross-link */}
      <ForEnterprises compact excludeHref="/solutions/private-ai-data" />

      {/* 7. Developer CTA */}
      <FinalCta
        eyebrow="Run compute-to-data"
        title="Compute travels. Data stays."
        description="Sealed datasets at source. Multi-sig approval on-chain. Only the agreed aggregate leaves the CVM, signed."
        command="phala deploy -c docker-compose.yml -n cohort-analysis --kms phala"
        agentPrompt={DATA_COANALYSIS_PROMPT}
        commandLabel="Deploy recipe"
        docsLabel="View docs"
        contactLabel="Talk to sales"
        bullets={[
          'Owner-side sealing CLI',
          'Multi-sig DstackApp gate',
          'Combined CPU + GPU TEE',
          'Sign-RPC aggregate output',
          'Any owner revokes globally',
        ]}
      />
    </ExaSurface>
  )
}
