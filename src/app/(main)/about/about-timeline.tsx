'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

type StarSource = readonly [string, string]

type TimelineMilestone = {
  year: string
  title: string
  copy: string
  source: string
  stars: number
  milestone: string
  tone: string
}

export function AboutTimeline({
  milestones,
  starSources,
}: {
  milestones: readonly TimelineMilestone[]
  starSources: readonly StarSource[]
}) {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const maxStars = useMemo(
    () => Math.max(...milestones.map((milestone) => milestone.stars)),
    [milestones],
  )

  useEffect(() => {
    let raf = 0

    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const node = sectionRef.current
        if (!node) return

        const rect = node.getBoundingClientRect()
        const scrollable = Math.max(1, node.offsetHeight - window.innerHeight)
        const scrolled = Math.min(Math.max(-rect.top, 0), scrollable)
        const revealDistance = scrollable
        const progress = Math.min(
          Math.max(1, milestones.length - 1),
          (scrolled / revealDistance) * Math.max(1, milestones.length - 1),
        )
        const nextIndex = Math.min(
          milestones.length - 1,
          Math.max(0, Math.floor(progress + 0.5)),
        )

        setScrollProgress(progress)
        setActiveIndex(nextIndex)
      })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [milestones.length])

  const activeMilestone = milestones[activeIndex]

  return (
    <section className="border-border border-b bg-[#f7f8f3]">
      <div
        ref={sectionRef}
        className="relative"
        style={{ height: `${milestones.length * 100}vh` }}
      >
        <div className="sticky top-0 flex h-screen items-center overflow-hidden px-5 sm:px-8 lg:px-12">
          <div className="mx-auto grid h-[calc(100vh-88px)] min-h-[520px] w-full max-w-[1220px] gap-5 lg:max-h-[700px] lg:grid-cols-[0.54fr_0.46fr]">
            <div className="min-h-0">
              <div className="flex h-full min-h-0 flex-col border border-[#d8d6cc] bg-[#f8faf7] p-5 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="exa-kicker font-mono text-[#607080]">
                      Build history
                    </p>
                    <h2 className="mt-4 max-w-[420px] text-[36px] leading-[.96] text-[#13263a]">
                      GitHub stars by year.
                    </h2>
                  </div>
                  <div className="border border-[#d8d6cc] bg-white p-4 text-right">
                    <p className="font-mono text-[12px] text-muted-foreground">
                      active year
                    </p>
                    <p className="mt-3 whitespace-nowrap font-mono text-[42px] leading-none text-[#13263a]">
                      {activeMilestone.year}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid gap-px border border-[#070908] bg-[#070908] sm:grid-cols-3">
                  {starSources.map(([label, value]) => (
                    <div
                      key={label}
                      className="flex min-h-20 flex-col justify-between bg-[#070908] p-3"
                    >
                      <span className="font-mono text-[10px] text-white/45">
                        {label}
                      </span>
                      <span className="font-mono text-[22px] leading-none text-primary">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid min-h-0 flex-1 gap-5 border-[#d5dce2] border-y py-5 [grid-template-columns:repeat(4,minmax(0,1fr))]">
                  {milestones.map((column, columnIndex) => {
                    const distance = Math.min(
                      Math.max(scrollProgress - columnIndex + 1, 0),
                      1,
                    )
                    const height = Math.max(
                      column.stars === 0
                        ? 10
                        : (column.stars / maxStars) * 100 * distance,
                      10,
                    )
                    const active = distance > 0

                    return (
                      <div
                        key={column.year}
                        className="flex min-h-0 flex-col justify-between"
                      >
                        <p
                          className={
                            active
                              ? 'whitespace-nowrap text-center font-mono text-[11px] text-[#13263a]'
                              : 'whitespace-nowrap text-center font-mono text-[11px] text-[#607080]'
                          }
                        >
                          {column.year}
                        </p>
                        <div className="mt-4 flex min-h-0 flex-1 items-end justify-center border-[#d5dce2] border-b bg-[linear-gradient(to_top,rgba(19,38,58,.06)_1px,transparent_1px)] bg-[size:100%_48px]">
                          <div
                            className="w-full max-w-[78px] border border-[#070908]/12 transition-[background-color] duration-300"
                            style={{
                              height: `${height}%`,
                              backgroundColor: active ? column.tone : '#e8ece5',
                            }}
                          />
                        </div>
                        <p
                          className={
                            active
                              ? 'mt-3 whitespace-nowrap text-center font-mono text-[12px] text-[#13263a]'
                              : 'mt-3 whitespace-nowrap text-center font-mono text-[12px] text-[#8c9288]'
                          }
                        >
                          {column.stars.toLocaleString()}
                        </p>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-5 bg-[#070908] p-4 text-white">
                  <p className="font-mono text-[11px] text-white/45">
                    milestone highlight
                  </p>
                  <p className="mt-3 text-[22px] leading-tight text-primary">
                    {activeMilestone.milestone}
                  </p>
                </div>
              </div>
            </div>

            <div className="relative min-h-0 overflow-hidden border border-border bg-border">
              {milestones.map((milestone, index) => {
                const rawOffset = (index - scrollProgress) * 100
                const translateY =
                  index === 0 ? 0 : Math.min(100, Math.max(0, rawOffset))

                return (
                  <article
                    key={milestone.year}
                    className="absolute inset-0 flex h-full flex-col justify-between bg-card p-6 will-change-transform md:p-8"
                    style={{
                      transform: `translate3d(0, ${translateY}%, 0)`,
                      transition: 'transform 80ms linear',
                      zIndex: index + 1,
                    }}
                  >
                    <div>
                      <p className="exa-kicker font-mono">
                        {String(index + 1).padStart(2, '0')} / {milestone.year}
                      </p>
                      <h3 className="mt-5 text-[48px] leading-[.98]">
                        {milestone.title}
                      </h3>
                      <p className="mt-6 max-w-xl text-[18px] leading-7 text-muted-foreground">
                        {milestone.copy}
                      </p>
                    </div>

                    <div className="mt-10 grid gap-px bg-border sm:grid-cols-2">
                      <div className="bg-[#070908] p-4 text-white">
                        <p className="font-mono text-[11px] text-white/45">
                          stars by this point
                        </p>
                        <p className="mt-4 font-mono text-[38px] leading-none text-primary">
                          {milestone.stars.toLocaleString()}
                        </p>
                      </div>
                      <div className="bg-[#f7f8f3] p-4">
                        <p className="font-mono text-[11px] text-muted-foreground">
                          source
                        </p>
                        <p className="mt-4 font-mono text-[16px] leading-tight text-[#13263a]">
                          {milestone.source}
                        </p>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
