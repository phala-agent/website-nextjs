import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Rocket,
  Twitter,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import {
  DnaManifestSnake,
  type ManifestLines,
} from '@/components/product/dna-manifest-snake'
import { ExaSurface } from '@/components/product/exa-typography'
import { AboutTimeline } from './about-timeline'
import teamData from './phala-team-list.json'

type TeamMember = {
  name: string
  role: string
  github?: string
  linkedin?: string
  twitter?: string
  description?: string
  category: 'founders' | 'leadership' | 'engineering' | 'operations'
}

const teamPhotos: Record<string, string> = {
  'doyle-guo': '/team/doyle-guo/teamxudong.png',
  'steven-liu': '/team/steven-liu/teamsteven.png',
  lee: '/team/lee/teamlee.png',
  'maggie-liu': '/team/maggie-liu/teammaggie.png',
  'shanyu-juneja': '/team/shanyu-juneja/teamshanyu.png',
  kinsley: '/team/kinsley/teamkingsley.png',
  'zoe-meckbach': '/team/zoe-meckbach/teamzoe.png',
  'zoé-meckbach': '/team/zoe-meckbach/teamzoe.png',
  'xiaolu-huang': '/team/xiaolu-huang/teamxiaolu.png',
  'joshua-waller': '/team/joshua-waller/teamjoshua.png',
  'dylan-kawalec': '/team/dylan-kawalec/teamdylan.png',
  'marvin-tong': '/team/marvin-tong/teammarvin.png',
  'hang-yin': '/team/hang-yin/teamhang.jpg',
  'kevin-wang': '/team/kevin-wang/teamkevin.png',
  'jayson-mcquown': '/team/jayson-mcquown/teamjayson.png',
  paco: '/team/paco/teampaco.png',
  'hugo-quelin': '/team/hugo-quelin/teamhugo.png',
  'shelven-zhou': '/team/shelven-zhou/teamshelven.jpeg',
  'wenfeng-wang': '/team/wenfeng-wang/teamwenfeng.jpeg',
}

const customOrder = [
  'Marvin Tong',
  'Hang Yin',
  'Zoé Meckbach',
  'Joshua Waller',
  'Doyle Guo',
  'Jayson McQuown',
  'Dylan Kawalec',
  'Kevin Wang',
  'Kinsley',
  'Xiaolu Huang',
  'Hugo Quelin',
  'Paco',
  'Shelven Zhou',
  'Wenfeng Wang',
  'Lee',
  'Steven Liu',
  'Maggie Liu',
  'Shanyu Juneja',
]

const ABOUT_MANIFEST: ManifestLines = [
  [{ text: 'Dear curious internet wanderer,', highlight: 'white' }],
  [
    { text: 'Welcome to Phala.', highlight: 'green', size: 'hero' },
    { text: 'We build' },
    { text: 'verifiable private compute.', size: 'wide' },
  ],
  [
    { text: 'AI is moving into' },
    { text: 'agents,' },
    { text: 'model APIs,' },
    { text: 'data jobs,' },
    { text: 'and GPU clusters.' },
  ],
  [
    { text: 'The next interface is not a page.' },
    { text: 'It is a runtime' },
    { text: 'making decisions' },
    { text: 'with private context.' },
  ],
  [
    { text: 'Those workloads carry prompts,' },
    { text: 'keys,' },
    { text: 'memory,' },
    { text: 'weights,' },
    { text: 'and customer data.' },
  ],
  [
    { text: 'Cloud logs,' },
    { text: 'host shells,' },
    { text: 'API traces,' },
    { text: 'and admin panels' },
    { text: 'should not become the trust model.' },
  ],
  [
    { text: 'Private execution', highlight: 'orange', size: 'wide' },
    { text: 'should not mean' },
    { text: 'trust the cloud account.' },
  ],
  [
    { text: 'A result should bring' },
    { text: 'hardware receipts', highlight: 'green', size: 'wide' },
    { text: 'with it.' },
  ],
  [
    { text: 'Proof should travel with the answer,' },
    { text: 'not sit in a dashboard' },
    { text: 'only the provider controls.' },
  ],
  [
    { text: 'The receipt binds' },
    { text: 'hardware,' },
    { text: 'runtime,' },
    { text: 'image,' },
    { text: 'compose,' },
    { text: 'and output.' },
  ],
  [
    { text: 'It should be useful to a developer,' },
    { text: 'an auditor,' },
    { text: 'a user,' },
    { text: 'and another agent.' },
  ],
  [
    { text: 'We want private AI to feel normal to build,' },
    { text: 'and difficult to fake.' },
  ],
  [
    { text: 'Builders should be able to' },
    { text: 'verify what ran', highlight: 'green', size: 'wide' },
    { text: 'without seeing the secret.' },
  ],
  [
    { text: 'That is why Phala exists:' },
    { text: 'public proof', highlight: 'orange', size: 'wide' },
    { text: 'for private AI.' },
  ],
]

const starSources = [
  ['Phala-Network', '1,263'],
  ['Dstack-TEE/dstack', '480'],
  ['Calculated total', '1,743'],
] as const

const milestones = [
  {
    year: '2018',
    title: 'Confidential compute for Web3',
    copy: 'The founding team starts from one premise: computation should be private without becoming unverifiable.',
    source: 'pre-public GitHub signal',
    stars: 0,
    milestone: 'research direction',
    tone: '#d5dbf8',
  },
  {
    year: '2020',
    title: 'TEE network goes live',
    copy: 'Phala ships decentralized TEE infrastructure and begins turning hardware attestation into a product surface.',
    source: 'Phala-Network + dstack',
    stars: 105,
    milestone: 'first open-source traction',
    tone: '#8b9fe0',
  },
  {
    year: '2024',
    title: 'GPU TEE and AI workloads',
    copy: 'The work expands from CPU enclaves into private inference, GPU capacity, and applied AI deployments.',
    source: 'Phala-Network + dstack',
    stars: 1049,
    milestone: 'AI infra adoption',
    tone: '#6b80cc',
  },
  {
    year: 'Now',
    title: 'dstack, Phala Cloud, public proof',
    copy: 'The current stack packages confidential runtimes, deployment tooling, and verifiable AI paths for production teams.',
    source: 'Phala-Network + dstack',
    stars: 1743,
    milestone: 'verifiable private AI stack',
    tone: '#c5ff2e',
  },
] as const

const principles = [
  {
    label: 'Root of trust',
    title: 'Proof before platform trust.',
    copy: 'Attestation, open source runtime paths, and public evidence are the product boundary.',
    tone: 'bg-[#070908] text-white',
  },
  {
    label: 'Builder path',
    title: 'Make confidential compute usable.',
    copy: 'Docker apps, GPU jobs, model APIs, and agent workloads should deploy without bespoke security plumbing.',
    tone: 'bg-primary text-[#070908]',
  },
  {
    label: 'Ecosystem',
    title: 'Portable across teams and clouds.',
    copy: 'Phala works with AI, data, GPU, and Web3 teams that need verifiable private execution.',
    tone: 'bg-[#d5dbf8] text-[#2d3250]',
  },
] as const

const galleryPhotos = [
  ['IMG_4083.jpg', 'Team offsite'],
  ['IMG_1691.jpg', 'Product planning'],
  ['IMG_7446.jpg', 'Builder session'],
  ['IMG_9884.jpg', 'Conference floor'],
] as const

function getTeamPhoto(name: string) {
  const slug = name.toLowerCase().replace(/\s+/g, '-')
  const firstName = name.split(' ')[0].toLowerCase()
  return teamPhotos[slug] || `/team/${slug}/team${firstName}.png`
}

function getTeamMembers(): TeamMember[] {
  const { founders, leadership, engineering, business_operations } =
    teamData.phala_team

  const allTeam: TeamMember[] = [
    ...founders.map((member) => ({ ...member, category: 'founders' as const })),
    ...leadership.map((member) => ({
      ...member,
      category: 'leadership' as const,
    })),
    ...engineering.map((member) => ({
      ...member,
      category: 'engineering' as const,
    })),
    ...business_operations.map((member) => ({
      ...member,
      category: 'operations' as const,
    })),
  ]

  return allTeam.sort((a, b) => {
    const indexA = customOrder.indexOf(a.name)
    const indexB = customOrder.indexOf(b.name)
    if (indexA !== -1 && indexB !== -1) return indexA - indexB
    if (indexA !== -1) return -1
    if (indexB !== -1) return 1
    return 0
  })
}

export default function About() {
  const team = getTeamMembers()

  return (
    <ExaSurface className="min-h-screen overflow-x-clip bg-background text-foreground">
      <main>
        <section className="border-border border-b bg-[#f7f8f3] px-5 py-5 sm:px-8 lg:px-12 lg:py-7">
          <div className="relative mx-auto w-full max-w-[1180px] overflow-hidden border border-border bg-[#f7f8f3]">
            <div className="pointer-events-none absolute inset-x-5 top-5 z-40 flex flex-wrap items-center justify-between gap-3 sm:inset-x-8">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center bg-primary">
                  <Image
                    src="/logo.svg"
                    alt=""
                    width={22}
                    height={22}
                    className="object-contain"
                  />
                </span>
                <span className="font-mono text-[15px] text-[#070908]">
                  PHALA MANIFEST
                </span>
              </div>
              <p className="font-mono text-[13px] text-[#070908]/62">
                private compute · public proof
              </p>
            </div>

            <DnaManifestSnake
              compact
              copyClassName="!top-[86px] !bottom-[118px] max-sm:!bottom-[92px]"
              manifestLines={ABOUT_MANIFEST}
              minHeightClass="min-h-[560px] sm:min-h-[620px] md:min-h-[680px]"
              snakeHome={{ x: 78, y: 56 }}
              showCards={false}
            />

            <div className="absolute inset-x-5 bottom-4 z-40 flex flex-wrap gap-3 sm:inset-x-8">
              <Link
                href="https://github.com/Phala-Network"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 border border-[#070908] bg-[#070908] px-4 text-[15px] text-white transition hover:bg-primary hover:text-[#070908]"
              >
                <Github className="size-4" />
                View GitHub
              </Link>
              <Link
                href="#team"
                className="inline-flex h-11 items-center gap-2 border border-[#070908]/18 bg-[#f7f8f3]/86 px-4 text-[15px] text-[#070908] transition hover:border-[#070908]"
              >
                Meet the team
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>

        <AboutTimeline milestones={milestones} starSources={starSources} />

        <section className="border-border border-b bg-[#070908] px-5 py-12 text-white sm:px-8 lg:px-12 lg:py-16">
          <div className="mx-auto grid w-full max-w-[1180px] gap-px border border-white/12 bg-white/12 lg:grid-cols-[minmax(0,0.98fr)_minmax(360px,0.72fr)]">
            <div className="min-w-0 bg-[#070908] p-5 sm:p-8">
              <p className="exa-kicker font-mono text-primary">
                What the company is built around
              </p>
              <h2 className="mt-4 max-w-2xl break-words text-[34px] leading-[1] text-white md:text-[52px]">
                A small team building the proof layer private AI needs.
              </h2>
              <div className="mt-8 grid gap-px bg-white/12 sm:grid-cols-2">
                {galleryPhotos.map(([file, label], index) => (
                  <div
                    key={file}
                    className={
                      index === 0
                        ? 'relative min-h-[300px] bg-card sm:col-span-2'
                        : 'relative min-h-40 bg-card'
                    }
                  >
                    <Image
                      src={`/team/mission-photos/${file}`}
                      alt={`Phala ${label.toLowerCase()}`}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute left-3 top-3 bg-[#070908]/84 px-2 py-1 font-mono text-[11px] text-primary">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-px bg-white/12">
              {principles.map((principle, index) => (
                <div
                  key={principle.title}
                  className={`${principle.tone} flex min-h-56 flex-col p-6`}
                >
                  <p className="font-mono text-[12px] opacity-60">
                    0{index + 1} / {principle.label}
                  </p>
                  <h3 className="mt-8 text-[30px] leading-[1]">
                    {principle.title}
                  </h3>
                  <p className="mt-auto pt-8 text-[15px] leading-6 opacity-80">
                    {principle.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="team"
          className="border-border border-b px-5 py-12 sm:px-8 lg:px-12 lg:py-16"
        >
          <div className="mx-auto w-full max-w-[1180px]">
            <div className="mb-8 grid gap-6 lg:grid-cols-[0.42fr_0.58fr] lg:items-center">
              <div>
                <p className="exa-kicker font-mono">Team</p>
                <h2 className="mt-4 break-words text-[34px] leading-[1] md:text-[52px]">
                  Operators, engineers, and ecosystem builders.
                </h2>
              </div>
              <p className="max-w-xl text-[17px] leading-7 text-muted-foreground lg:justify-self-end">
                A compact group working across research, product, engineering,
                developer relations, sales, and community.
              </p>
            </div>

            <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member) => (
                <TeamCard key={member.name} member={member} />
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="mx-auto grid w-full max-w-[1180px] gap-px border border-border bg-border lg:grid-cols-[0.72fr_1.28fr]">
            <div className="bg-primary p-6 text-[#070908] md:p-8">
              <p className="font-mono text-[12px]">Join Phala</p>
              <h2 className="mt-5 max-w-md text-[42px] leading-[.95] md:text-[58px]">
                Work on private AI infrastructure.
              </h2>
            </div>
            <div className="grid gap-px bg-border sm:grid-cols-2">
              <Link
                href="https://www.linkedin.com/company/phala-network/jobs/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-44 flex-col justify-between bg-[#070908] p-6 text-white transition hover:bg-black"
              >
                <Rocket className="size-5 text-primary" />
                <span className="text-[24px] leading-tight">
                  View open roles
                </span>
              </Link>
              <Link
                href="mailto:hire@phala.network"
                className="group flex min-h-44 flex-col justify-between bg-card p-6 transition hover:bg-[#f7f8f3]"
              >
                <Mail className="size-5 text-foreground" />
                <span className="text-[24px] leading-tight">
                  Contact hiring
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </ExaSurface>
  )
}

function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="group bg-card p-4 transition hover:bg-[#f7f8f3]">
      <div className="relative aspect-[4/4.6] overflow-hidden border border-border bg-[#f7f8f3]">
        <Image
          src={getTeamPhoto(member.name)}
          alt={member.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="mt-4 border-border border-t pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[22px] leading-tight">{member.name}</h3>
            <p className="mt-1 font-mono text-[11px] text-muted-foreground">
              {member.role}
            </p>
          </div>
          <div className="flex shrink-0 gap-1">
            {member.github ? (
              <SocialLink
                href={`https://github.com/${member.github}`}
                label={`${member.name} GitHub`}
                icon={<Github className="size-3.5" />}
              />
            ) : null}
            {member.linkedin ? (
              <SocialLink
                href={member.linkedin}
                label={`${member.name} LinkedIn`}
                icon={<Linkedin className="size-3.5" />}
              />
            ) : null}
            {member.twitter ? (
              <SocialLink
                href={member.twitter}
                label={`${member.name} X`}
                icon={<Twitter className="size-3.5" />}
              />
            ) : null}
          </div>
        </div>
        {member.description ? (
          <p className="mt-4 line-clamp-3 text-[13px] leading-5 text-muted-foreground">
            {member.description}
          </p>
        ) : null}
      </div>
    </article>
  )
}

function SocialLink({
  href,
  label,
  icon,
}: {
  href: string
  label: string
  icon: ReactNode
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex size-8 items-center justify-center border border-border bg-card transition hover:border-foreground hover:bg-primary"
    >
      {icon}
    </Link>
  )
}
