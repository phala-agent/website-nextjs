import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface TagWithCount {
  name: string
  count: number
  category: string
}

interface TagsSkills2Props {
  tags: TagWithCount[]
}

export default function TagsSkills2({ tags }: TagsSkills2Props) {
  if (!tags.length) return null

  return (
    <section
      id="topics"
      className="border-border border-b px-5 py-12 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1220px]">
        <div className="mb-8 grid gap-4 lg:grid-cols-[0.7fr_0.3fr]">
          <h2 className="font-display text-4xl leading-tight md:text-5xl">
            Browse by Topic
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Explore articles organized by key areas of confidential computing
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {tags.map((tag) => (
            <Link
              key={tag.name}
              href={`/learn/tags/${tag.name}`}
              className="group relative flex min-h-[148px] items-end justify-between gap-4 bg-background p-5 transition hover:bg-[#c5ff2e]"
            >
              <div className="flex-1">
                <p className="mb-7 font-mono text-xs font-bold uppercase tracking-[.08em] text-muted-foreground group-hover:text-[#070908]/64">
                  {tag.category}
                </p>
                <h3 className="mb-1 text-xl font-semibold transition-colors">
                  {tag.name}
                </h3>
                <p className="text-sm text-muted-foreground group-hover:text-[#070908]/70">
                  {tag.count} {tag.count === 1 ? 'article' : 'articles'}
                </p>
              </div>
              <ArrowRight className="mb-1 size-5 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-[#070908]" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
