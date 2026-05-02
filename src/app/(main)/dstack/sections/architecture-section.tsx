import { ArrowRight } from 'lucide-react'

import { architectureNodes, DESIGN_DOCS } from './data'
import { PageContainer, SectionHeader } from './shared'

export function ArchitectureSection() {
  return (
    <section className="border-border border-b bg-background py-16 md:py-20">
      <PageContainer>
        <SectionHeader
          eyebrow="Architecture"
          title="A complete TEE stack, not a bag of security primitives."
          copy="VMM launches the confidential VM. Guest Agent exposes app-friendly APIs. KMS releases secrets only after attestation. Gateway turns runtime proof into RA-HTTPS endpoints."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative min-h-[520px] overflow-hidden border border-border bg-[#070908] p-5 text-white">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.08)_1px,transparent_1px)] bg-[size:32px_32px] opacity-45" />
            <div className="relative grid h-full grid-rows-[auto_1fr_auto] gap-4">
              <div className="flex items-center justify-between border border-white/10 bg-white/5 p-3">
                <span className="font-mono text-xs text-primary">dstack architecture</span>
                <span className="font-mono text-xs text-white/45">CPU + GPU TEE</span>
              </div>
              <div className="grid content-center gap-3">
                {architectureNodes.map((node, index) => (
                  <div key={node.title} className="grid grid-cols-[120px_1fr] items-stretch gap-3">
                    <div className="border border-white/15 bg-white/5 p-3 font-mono text-[12px] text-white/55">
                      0{index + 1}
                    </div>
                    <div
                      className={`border p-4 ${
                        node.tone === 'dark'
                          ? 'border-primary bg-primary text-black'
                          : node.tone === 'green'
                            ? 'border-primary/80 bg-primary/15'
                            : 'border-white/15 bg-white/7'
                      }`}
                    >
                      <p className="text-[22px] leading-none">{node.title}</p>
                      <p className="mt-2 font-mono text-[12px] opacity-70">{node.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-px bg-white/10 text-[12px]">
                {['measured boot', 'remote attestation', 'RA-HTTPS'].map((item) => (
                  <div key={item} className="bg-[#070908] p-3 font-mono text-white/65">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="grid gap-px border border-border bg-border md:grid-cols-2">
            {architectureNodes.map((node) => (
              <div key={node.title} className="bg-[#fbfcf8] p-5">
                <p className="font-mono text-[12px] text-muted-foreground">{node.subtitle}</p>
                <h3 className="mt-3 text-[26px] leading-none">{node.title}</h3>
                <p className="mt-4 text-[15px] leading-6 text-muted-foreground">{node.body}</p>
              </div>
            ))}
            <a
              className="group flex min-h-[210px] flex-col justify-between bg-primary p-5 text-primary-foreground"
              href={DESIGN_DOCS}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="font-mono text-[12px]">design docs</span>
              <span className="text-[28px] leading-none">
                Read the architecture notes
                <ArrowRight className="mt-4 size-5 transition group-hover:translate-x-1" />
              </span>
            </a>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
