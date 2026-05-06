import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function LatestNews() {
  return (
    <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
      <div className="mx-auto grid w-full max-w-[1180px] gap-px border border-border bg-border md:grid-cols-[1fr_auto] md:items-stretch">
        <div className="bg-[#101310] p-5 text-white sm:p-6">
          <p className="font-mono text-[12px] text-white/45">
            Partnership news
          </p>
          <h2 className="mt-4 max-w-[620px] text-[34px] leading-[1.04] sm:text-[44px]">
            Follow new ecosystem launches and integration notes.
          </h2>
        </div>
        <div className="flex items-center bg-[#101310] p-5 sm:p-6">
          <Link
            href="/tags/Partnerships"
            className="inline-flex h-11 items-center justify-center gap-2 border border-primary bg-primary px-4 text-[15px] text-primary-foreground transition hover:bg-primary/90"
          >
            View news
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
