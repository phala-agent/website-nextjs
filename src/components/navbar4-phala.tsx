'use client'

import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Atom,
  Award,
  BadgeCheck,
  BookOpen,
  Bot,
  Boxes,
  Briefcase,
  Building2,
  Cloud,
  Compass,
  Cpu,
  Cuboid,
  Database,
  Dna,
  ExternalLink,
  GitCompare,
  Gpu,
  Handshake,
  HeartPulse,
  Hexagon,
  History,
  LayoutTemplate,
  Map,
  Menu,
  MessageSquareCode,
  Network,
  Newspaper,
  Palette,
  Rocket,
  Scale,
  Server,
  Shield,
  ShieldCheck,
  TrendingUp,
  Wallet,
  X,
} from 'lucide-react'
import { useState } from 'react'

import { CvmIcon } from '@/components/icons/cvm'
import { GpuTeeIcon } from '@/components/icons/gpu-tee'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'

// Products Menu Data
const coreProducts = [
  {
    id: 'product-1',
    title: 'Confidential VM',
    description: 'Secure virtual machines with hardware-level encryption.',
    href: '/confidential-vm',
    icon: CvmIcon,
  },
  {
    id: 'product-2',
    title: 'Confidential AI Models',
    description: 'Run AI models with complete privacy and security.',
    href: '/confidential-ai-models',
    icon: Atom,
  },
  {
    id: 'product-3',
    title: 'GPU TEE',
    description: 'Hardware-enforced confidential computing on GPUs.',
    href: '/gpu-tee',
    icon: GpuTeeIcon,
  },
]

const zeroTrustSDK = [
  {
    id: 'product-4',
    title: 'dStack',
    description: 'Decentralized infrastructure for secure computing.',
    href: '/dstack',
    icon: Boxes,
  },
]

const trustCenter = {
  id: 'product-5',
  title: 'Trust Center',
  description: 'SOC 2, HIPAA compliance & security controls.',
  href: '/trust',
  icon: ShieldCheck,
}

const nvidiaProducts = [
  {
    id: 'gpu-1',
    title: 'H100',
    href: '/gpu-tee/h100',
    icon: Gpu,
  },
  {
    id: 'gpu-2',
    title: 'H200',
    href: '/gpu-tee/h200',
    icon: Cpu,
  },
  {
    id: 'gpu-3',
    title: 'B300',
    href: '/gpu-tee/b300',
    icon: Cuboid,
  },
]

const comparisons = [
  {
    id: 'compare-1',
    title: 'vs AWS Nitro',
    href: '/compare/phala-vs-aws-nitro',
    icon: Server,
  },
  {
    id: 'compare-2',
    title: 'vs GCP',
    href: '/compare/phala-vs-gcp',
    icon: Cloud,
  },
  {
    id: 'compare-3',
    title: 'vs Tinfoil',
    href: '/compare/phala-vs-tinfoil',
    icon: Shield,
  },
]

// Solutions Menu Data
const solutionCategories = [
  {
    title: 'AI Solutions',
    solutions: [
      {
        id: 'solution-1',
        title: 'Private AI Data',
        description: 'Keep your AI data private and secure.',
        href: '/solutions/private-ai-data',
        icon: Database,
      },
      {
        id: 'solution-2',
        title: 'Private AI Inference',
        description: 'Run AI inference with complete privacy.',
        href: '/solutions/private-ai-inference',
        icon: MessageSquareCode,
      },
      {
        id: 'solution-3',
        title: 'Private Training',
        description: 'Fine-tune or co-train on sealed datasets.',
        href: '/solutions/private-training',
        icon: Dna,
      },
      {
        id: 'solution-4',
        title: 'AI Agents',
        description: 'Build intelligent agents with privacy guarantees.',
        href: '/solutions/ai-agents',
        icon: Bot,
      },
    ],
  },
  {
    title: 'Use Cases',
    solutions: [
      {
        id: 'usecase-1',
        title: 'Financial AI',
        description: 'Confidential AI for financial services.',
        href: '/success-stories/financial-services',
        icon: TrendingUp,
      },
      {
        id: 'usecase-2',
        title: 'Legal AI',
        description: 'Privacy-preserving AI for legal workflows.',
        href: '/success-stories/legal',
        icon: Scale,
      },
      {
        id: 'usecase-3',
        title: 'Healthcare AI',
        description: 'Secure AI for healthcare applications.',
        href: '/success-stories/healthcare-research',
        icon: HeartPulse,
      },
      {
        id: 'usecase-4',
        title: 'AI SaaS',
        description: 'Build privacy-first AI SaaS products.',
        href: '/success-stories/ai-saas-platform',
        icon: Cloud,
      },
      {
        id: 'usecase-5',
        title: 'Decentralized AI',
        description: 'Decentralized AI infrastructure.',
        href: '/success-stories/decentralized-ai',
        icon: Network,
      },
    ],
  },
]

// Developers Menu Data
const developers = [
  {
    id: 'dev-1',
    title: 'Documentation',
    description: 'Complete guides and API references.',
    href: 'https://docs.phala.com/',
    icon: BookOpen,
  },
  {
    id: 'dev-2',
    title: 'Learn',
    description: 'Educational resources and tutorials.',
    href: '/learn',
    icon: Compass,
  },
  {
    id: 'dev-3',
    title: 'Guides',
    description: 'Step-by-step tutorials for developers.',
    href: '/tags/Developers',
    icon: Map,
  },
  {
    id: 'dev-4',
    title: 'Templates',
    description: 'Start quickly with ready-made templates.',
    href: 'https://cloud.phala.com/templates',
    icon: LayoutTemplate,
  },
  {
    id: 'dev-5',
    title: 'Service Status',
    description: 'Check real-time service availability.',
    href: 'https://status.phala.network/',
    icon: Activity,
  },
  {
    id: 'dev-6',
    title: 'Startup Program',
    description: 'Get support for your startup.',
    href: '/startup-program',
    icon: Rocket,
  },
]

// Resources Menu Data
const resourcesCommunity = [
  {
    id: 'resource-1',
    title: 'Blog',
    description: 'Latest updates and insights from Phala.',
    href: '/blog',
    icon: Newspaper,
  },
  {
    id: 'resource-2',
    title: 'Compliance',
    description: 'SOC 2, HIPAA compliance & security controls.',
    href: '/trust',
    icon: BadgeCheck,
  },
  {
    id: 'resource-3',
    title: 'Ecosystem/Partnerships',
    description: 'Explore our partner network.',
    href: '/partnerships',
    icon: Handshake,
  },
  {
    id: 'resource-4',
    title: 'Ambassador Program',
    description: 'Join our global community.',
    href: 'https://github.com/Phala-Network/growth-program',
    icon: Award,
  },
  {
    id: 'resource-5',
    title: 'Changelog',
    description: 'Track product updates and releases.',
    href: '/changelog',
    icon: History,
  },
  {
    id: 'resource-6',
    title: 'Media Kit',
    description: 'Brand assets and press resources.',
    href: 'https://drive.google.com/drive/folders/1u60uDV8CnZBBhySZMJfiMQ0XgdJXkVhq',
    icon: Palette,
  },
  {
    id: 'resource-7',
    title: 'Career',
    description: 'Join the Phala team.',
    href: 'https://wellfound.com/company/phala-network',
    icon: Briefcase,
  },
]

const resourcesNetwork = [
  {
    id: 'network-1',
    title: 'About Phala Network',
    description: 'Learn about our mission and vision.',
    href: 'https://docs.phala.com/network',
    icon: Building2,
  },
  {
    id: 'network-2',
    title: 'Wallet, Stake, Bridge',
    description: 'Manage your PHA tokens.',
    href: 'https://app.phala.network/',
    icon: Wallet,
  },
  {
    id: 'network-3',
    title: 'Provide Secure GPU',
    description: 'Become a compute provider.',
    href: 'https://docs.phala.com/network/compute-providers/run-GPU-on-phala/gpu-deployment-guide',
    icon: GpuTeeIcon,
  },
  {
    id: 'network-4',
    title: 'Secured by Blockchain',
    description: 'Explore the network explorer.',
    href: 'https://explorer.phala.network/',
    icon: Hexagon,
  },
]

// Helper function to check if link is external
const isExternalLink = (href: string) => href.startsWith('http')

const menuSectionClass = 'grid gap-3'
const menuSectionTitleClass =
  'border-border border-b pb-2 text-left font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground'
const menuCardClass =
  'group flex min-h-14 flex-row items-start gap-3 border border-border bg-background px-3 py-3 text-left transition-colors hover:border-primary-700 hover:bg-muted/40 dark:hover:border-primary'
const menuCardCompactClass =
  'group flex min-h-11 flex-row items-center gap-3 border border-border bg-background px-3 py-2.5 text-left transition-colors hover:border-primary-700 hover:bg-muted/40 dark:hover:border-primary'
const menuIconClass =
  'mt-0.5 size-5 shrink-0 text-foreground transition-colors group-hover:text-primary-700 dark:group-hover:text-primary'
const menuIconCompactClass =
  'size-4 shrink-0 text-foreground transition-colors group-hover:text-primary-700 dark:group-hover:text-primary'
const menuTitleClass =
  'flex items-center gap-1.5 text-[15px] font-medium leading-5 text-foreground'
const menuDescriptionClass = 'mt-1 text-[13px] leading-5 text-muted-foreground'

// Products Menu Component
const ProductsMenu = () => (
  <div className="grid gap-5">
    {/* Row 1: Core Products */}
    <div className={menuSectionClass}>
      <div className={menuSectionTitleClass}>
        <strong>Core Products</strong>
      </div>
      <menu className="grid gap-2 md:grid-cols-3">
        {coreProducts.map((product) => (
          <div key={product.id}>
            <NavigationMenuLink
              href={product.href}
              {...(isExternalLink(product.href) && {
                target: '_blank',
                rel: 'noopener noreferrer',
              })}
              className={menuCardClass}
            >
              <product.icon className={menuIconClass} strokeWidth={1.25} />
              <div className="min-w-0 flex-1">
                <div className={menuTitleClass}>{product.title}</div>
                <p className={menuDescriptionClass}>{product.description}</p>
              </div>
              <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1 lg:hidden" />
            </NavigationMenuLink>
          </div>
        ))}
      </menu>
    </div>

    {/* Row 2: Zero Trust SDK + Trust Center */}
    <div className={menuSectionClass}>
      <div className={menuSectionTitleClass}>
        <strong>Zero Trust SDK</strong>
      </div>
      <menu className="grid gap-2 md:grid-cols-2">
        {zeroTrustSDK.map((product) => (
          <div key={product.id}>
            <NavigationMenuLink
              href={product.href}
              {...(isExternalLink(product.href) && {
                target: '_blank',
                rel: 'noopener noreferrer',
              })}
              className={menuCardClass}
            >
              <product.icon className={menuIconClass} strokeWidth={1.25} />
              <div className="min-w-0 flex-1">
                <div className={menuTitleClass}>{product.title}</div>
                <p className={menuDescriptionClass}>{product.description}</p>
              </div>
              <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1 lg:hidden" />
            </NavigationMenuLink>
          </div>
        ))}
        <div key={trustCenter.id}>
          <NavigationMenuLink
            href={trustCenter.href}
            {...(isExternalLink(trustCenter.href) && {
              target: '_blank',
              rel: 'noopener noreferrer',
            })}
            className={menuCardClass}
          >
            <trustCenter.icon className={menuIconClass} strokeWidth={1.25} />
            <div className="min-w-0 flex-1">
              <div className={menuTitleClass}>
                {trustCenter.title}
                {isExternalLink(trustCenter.href) && (
                  <ExternalLink className="size-3 opacity-50" />
                )}
              </div>
              <p className={menuDescriptionClass}>{trustCenter.description}</p>
            </div>
            <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1 lg:hidden" />
          </NavigationMenuLink>
        </div>
      </menu>
    </div>

    {/* Row 3: Nvidia Confidential Compute (Left) + Comparisons (Right) */}
    <div className="grid gap-5 md:grid-cols-2">
      {/* Left: Nvidia Confidential Compute */}
      <div className={menuSectionClass}>
        <div className={menuSectionTitleClass}>
          <strong>Nvidia Confidential Compute</strong>
        </div>
        <menu className="grid gap-2">
          {nvidiaProducts.map((product) => (
            <div key={product.id}>
              <NavigationMenuLink
                href={product.href}
                {...(isExternalLink(product.href) && {
                  target: '_blank',
                  rel: 'noopener noreferrer',
                })}
                className={menuCardCompactClass}
              >
                <product.icon className={menuIconCompactClass} strokeWidth={1.25} />
                <div className="min-w-0 flex-1">
                  <div className={menuTitleClass}>{product.title}</div>
                </div>
                <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1 lg:hidden" />
              </NavigationMenuLink>
            </div>
          ))}
        </menu>
      </div>

      {/* Right: Comparisons */}
      <div className={menuSectionClass}>
        <div className={menuSectionTitleClass}>
          <strong>Comparisons</strong>
        </div>
        <menu className="grid gap-2">
          {comparisons.map((comparison) => (
            <div key={comparison.id}>
              <NavigationMenuLink
                href={comparison.href}
                {...(isExternalLink(comparison.href) && {
                  target: '_blank',
                  rel: 'noopener noreferrer',
                })}
                className={menuCardCompactClass}
              >
                <comparison.icon className={menuIconCompactClass} strokeWidth={1.25} />
                <div className="min-w-0 flex-1">
                  <div className={menuTitleClass}>{comparison.title}</div>
                </div>
                <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1 lg:hidden" />
              </NavigationMenuLink>
            </div>
          ))}
        </menu>
      </div>
    </div>
  </div>
)

// Solutions Menu Component
const SolutionsMenu = () => (
  <div className="grid gap-5">
    {solutionCategories.map((category) => (
      <div key={category.title} className={menuSectionClass}>
        <div className={menuSectionTitleClass}>
          <strong>{category.title}</strong>
        </div>
        <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
          {category.solutions.map((solution) => (
            <NavigationMenuLink
              key={solution.id}
              href={solution.href}
              {...(isExternalLink(solution.href) && {
                target: '_blank',
                rel: 'noopener noreferrer',
              })}
              className={menuCardClass}
            >
              <solution.icon className={menuIconClass} strokeWidth={1.25} />
              <div className="min-w-0 flex-1">
                <div className={menuTitleClass}>
                  {solution.title}
                  {isExternalLink(solution.href) && (
                    <ExternalLink className="size-3 opacity-50" />
                  )}
                </div>
                <p className={menuDescriptionClass}>{solution.description}</p>
              </div>
              <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1 lg:hidden" />
            </NavigationMenuLink>
          ))}
        </div>
      </div>
    ))}
  </div>
)

// Developers Menu Component
const DevelopersMenu = () => (
  <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
    {developers.map((item) => (
      <NavigationMenuLink
        key={item.id}
        href={item.href}
        {...(isExternalLink(item.href) && {
          target: '_blank',
          rel: 'noopener noreferrer',
        })}
        className={menuCardClass}
      >
        <item.icon className={menuIconClass} strokeWidth={1.25} />
        <div className="min-w-0 flex-1">
          <div className={menuTitleClass}>
            {item.title}
            {isExternalLink(item.href) && (
              <ExternalLink className="size-3 opacity-50" />
            )}
          </div>
          <p className={menuDescriptionClass}>{item.description}</p>
        </div>
        <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1 lg:hidden" />
      </NavigationMenuLink>
    ))}
  </div>
)

// Resources Menu Component
const ResourcesMenu = () => (
  <div className="grid gap-5">
    <div className={menuSectionClass}>
      <div className={menuSectionTitleClass}>
        <strong>Community</strong>
      </div>
      <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
        {resourcesCommunity.map((resource) => (
          <NavigationMenuLink
            key={resource.id}
            href={resource.href}
            {...(isExternalLink(resource.href) && {
              target: '_blank',
              rel: 'noopener noreferrer',
            })}
            className={menuCardClass}
          >
            <resource.icon className={menuIconClass} strokeWidth={1.25} />
            <div className="min-w-0 flex-1">
              <div className={menuTitleClass}>
                {resource.title}
                {isExternalLink(resource.href) && (
                  <ExternalLink className="size-3 opacity-50" />
                )}
              </div>
              <p className={menuDescriptionClass}>{resource.description}</p>
            </div>
            <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1 lg:hidden" />
          </NavigationMenuLink>
        ))}
      </div>
    </div>
    <div className={menuSectionClass}>
      <div className={menuSectionTitleClass}>
        <strong>Network</strong>
      </div>
      <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
        {resourcesNetwork.map((resource) => (
          <NavigationMenuLink
            key={resource.id}
            href={resource.href}
            {...(isExternalLink(resource.href) && {
              target: '_blank',
              rel: 'noopener noreferrer',
            })}
            className={menuCardClass}
          >
            <resource.icon className={menuIconClass} strokeWidth={1.25} />
            <div className="min-w-0 flex-1">
              <div className={menuTitleClass}>
                {resource.title}
                {isExternalLink(resource.href) && (
                  <ExternalLink className="size-3 opacity-50" />
                )}
              </div>
              <p className={menuDescriptionClass}>{resource.description}</p>
            </div>
            <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1 lg:hidden" />
          </NavigationMenuLink>
        ))}
      </div>
    </div>
  </div>
)

const navigationMenuItems = [
  {
    key: 'products',
    label: 'Products',
    component: ProductsMenu,
  },
  {
    key: 'solutions',
    label: 'Solutions',
    component: SolutionsMenu,
  },
  {
    key: 'developers',
    label: 'Developers',
    component: DevelopersMenu,
  },
  {
    key: 'resources',
    label: 'Resources',
    component: ResourcesMenu,
  },
] as const

const PhalaNavbar4 = () => {
  const [open, setOpen] = useState(false)
  const [submenu, setSubmenu] = useState<
    'products' | 'solutions' | 'developers' | 'resources' | null
  >(null)

  return (
    <section className="v3-chrome bg-background fixed inset-x-0 top-0 z-50">
      {/* SEO-friendly hidden static navigation */}
      <nav className="sr-only" aria-label="Main navigation">
        <ul>
          <li>
            <a href="/">Products</a>
            <ul>
              {coreProducts.map((item) => (
                <li key={item.id}>
                  <a href={item.href}>{item.title}</a>
                </li>
              ))}
              {zeroTrustSDK.map((item) => (
                <li key={item.id}>
                  <a href={item.href}>{item.title}</a>
                </li>
              ))}
              <li>
                <a href={trustCenter.href}>{trustCenter.title}</a>
              </li>
              {nvidiaProducts.map((item) => (
                <li key={item.id}>
                  <a href={item.href}>{item.title}</a>
                </li>
              ))}
              {comparisons.map((item) => (
                <li key={item.id}>
                  <a href={item.href}>{item.title}</a>
                </li>
              ))}
            </ul>
          </li>
          <li>
            <a href="/">Solutions</a>
            <ul>
              {solutionCategories.flatMap((category) =>
                category.solutions.map((item) => (
                  <li key={item.id}>
                    <a href={item.href}>{item.title}</a>
                  </li>
                )),
              )}
            </ul>
          </li>
          <li>
            <a href="/">Developers</a>
            <ul>
              {developers.map((item) => (
                <li key={item.id}>
                  <a href={item.href}>{item.title}</a>
                </li>
              ))}
            </ul>
          </li>
          <li>
            <a href="/">Resources</a>
            <ul>
              {resourcesCommunity.map((item) => (
                <li key={item.id}>
                  <a href={item.href}>{item.title}</a>
                </li>
              ))}
              {resourcesNetwork.map((item) => (
                <li key={item.id}>
                  <a href={item.href}>{item.title}</a>
                </li>
              ))}
            </ul>
          </li>
          <li>
            <a href="/pricing">Pricing</a>
          </li>
          <li>
            <a href="/about">About Us</a>
          </li>
          <li>
            <a href="/contact">Contact</a>
          </li>
          <li>
            <a href="https://cloud.phala.com/login">Sign in</a>
          </li>
          <li>
            <a href="https://cloud.phala.com/register">Sign up</a>
          </li>
        </ul>
      </nav>

      <div className="mx-auto max-w-[1920px] px-5 sm:px-8">
        <NavigationMenu className="min-w-full [&>div:last-child]:left-auto">
          <div className="flex min-h-[72px] w-full items-center justify-between gap-3 py-2">
            <a href="/" className="flex items-center gap-2">
              <img
                src="/home/logo.svg"
                className="h-9 w-auto"
                alt="Phala Network"
              />
            </a>
            <div className="flex items-center gap-2 xl:gap-6">
              <NavigationMenuList className="hidden gap-1 lg:flex">
                {navigationMenuItems.map((item) => (
                  <NavigationMenuItem key={item.key}>
                    <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
                    <NavigationMenuContent className="min-w-[860px] max-w-[calc(100vw-40px)] border border-border bg-background p-4">
                      <item.component />
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ))}
                <NavigationMenuItem>
                  <NavigationMenuLink
                    href="/pricing"
                    className="group inline-flex h-9 w-max items-center justify-center rounded-[4px] bg-transparent px-3 py-2 text-[15px] font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground focus:bg-muted focus:text-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-muted data-[state=open]:bg-muted"
                  >
                    Pricing
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    href="/about"
                    className="group inline-flex h-9 w-max items-center justify-center rounded-[4px] bg-transparent px-3 py-2 text-[15px] font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground focus:bg-muted focus:text-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-muted data-[state=open]:bg-muted"
                  >
                    About Us
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                className="hidden h-9 px-4 text-[15px] md:inline-flex"
                asChild
              >
                <a href="/contact">Contact</a>
              </Button>
              <Button
                variant="ghost"
                className="hidden h-9 bg-[#101310] px-4 text-[15px] text-white hover:bg-[#101310]/90 hover:text-white md:inline-flex"
                asChild
              >
                <a href="https://cloud.phala.com/login">Sign in</a>
              </Button>
              <Button
                className="hidden h-9 px-5 text-[15px] md:inline-flex"
                asChild
              >
                <a href="https://cloud.phala.com/register">Start building</a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="Main Menu"
                className="lg:hidden"
                onClick={() => {
                  if (open) {
                    setOpen(false)
                    setSubmenu(null)
                  } else {
                    setOpen(true)
                  }
                }}
              >
                {!open && <Menu className="size-4" />}
                {open && <X className="size-4" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {open && (
            <div className="border-border bg-background container fixed inset-0 top-[72px] z-40 flex h-[calc(100vh-72px)] w-full flex-col overflow-auto border-t lg:hidden">
              {submenu && (
                <div className="mt-3">
                  <Button
                    variant="link"
                    onClick={() => setSubmenu(null)}
                    className="relative -left-4"
                  >
                    <ArrowLeft className="size-4 text-xs" />
                    Go back
                  </Button>
                </div>
              )}
              {submenu === null && (
                <div>
                  {navigationMenuItems.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      className="border-border flex w-full items-center border-b py-6 text-left"
                      onClick={() => setSubmenu(item.key)}
                    >
                      <span className="flex-1 text-sm font-medium">
                        {item.label}
                      </span>
                      <span className="shrink-0">
                        <ArrowRight className="size-4" />
                      </span>
                    </button>
                  ))}
                  <a
                    href="/pricing"
                    className="border-border flex w-full items-center border-b py-6 text-left"
                  >
                    <span className="flex-1 text-sm font-medium">Pricing</span>
                  </a>
                  <a
                    href="/about"
                    className="border-border flex w-full items-center border-b py-6 text-left"
                  >
                    <span className="flex-1 text-sm font-medium">About Us</span>
                  </a>
                  <a
                    href="/contact"
                    className="border-border flex w-full items-center border-b py-6 text-left"
                  >
                    <span className="flex-1 text-sm font-medium">Contact</span>
                  </a>
                  <a
                    href="https://cloud.phala.com/login"
                    className="border-border flex w-full items-center border-b py-6 text-left"
                  >
                    <span className="flex-1 text-sm font-medium">Sign in</span>
                  </a>
                  <a
                    href="https://cloud.phala.com/register"
                    className="border-border flex w-full items-center border-b py-6 text-left"
                  >
                    <span className="flex-1 text-sm font-medium">Sign up</span>
                  </a>
                </div>
              )}
              {navigationMenuItems.map(
                (item) =>
                  submenu === item.key && (
                    <div key={item.key}>
                      <h2 className="pb-6 pt-4 text-lg font-medium">
                        {item.label}
                      </h2>
                      <item.component />
                    </div>
                  ),
              )}
              {/* Mobile menu footer */}
              <div className="mx-[2rem] mt-auto flex flex-col items-center gap-8 py-24">
                <Button asChild>
                  <a href="https://cloud.phala.com">Start building</a>
                </Button>
              </div>
            </div>
          )}
        </NavigationMenu>
      </div>
    </section>
  )
}

export { PhalaNavbar4 }
