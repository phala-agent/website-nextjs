import { ArchitectureSection } from './architecture-section'
import { AuditSection } from './audit-section'
import { dstackPageStyle, type DstackClientProps } from './data'
import { DemoSection } from './demo-section'
import { FeatureSection } from './feature-section'
import { FinalCtaSection } from './final-cta-section'
import { HeroSection } from './hero-section'
import { DstackFontStyles } from './styles'

export function DstackPageContent({ starCount, isStandalone = false }: DstackClientProps) {
  return (
    <main className="dstack-v3 bg-background text-foreground" style={dstackPageStyle}>
      <DstackFontStyles />
      <HeroSection starCount={starCount} isStandalone={isStandalone} />
      <ArchitectureSection />
      <FeatureSection />
      <DemoSection />
      <AuditSection />
      <FinalCtaSection isStandalone={isStandalone} />
    </main>
  )
}
