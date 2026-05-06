'use client'

import { PhalaNodeMap } from '@/components/phala-node-map'

import {
  AiStageSection,
  BenefitsSection,
  CvmFontStyles,
  DeploymentSection,
  FAQSection,
  HeroSection,
  MultiTEESection,
  cvmTypeVars,
} from './sections/content'

export default function ConfidentialVmPage() {
  return (
    <main
      className="cvm-exa w-full overflow-hidden bg-background"
      style={cvmTypeVars}
    >
      <CvmFontStyles />
      <HeroSection />
      <AiStageSection />
      <MultiTEESection />
      <PhalaNodeMap />
      <DeploymentSection />
      <BenefitsSection />
      <FAQSection />
    </main>
  )
}
