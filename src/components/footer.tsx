'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { startTransition, useActionState, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { AiOutlineLoading3Quarters } from 'react-icons/ai'
import {
  FaDiscord,
  FaLinkedin,
  FaRss,
  FaTelegram,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6'

import { Logo, LogoImageDesktop, LogoImageMobile } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useLocalizedHref, useSourceT, useT } from '@/i18n/client'
import { subscribe } from '@/lib/actions/subscribe'
import {
  type SubscribeFormData,
  type SubscribeState,
  subscribeSchema,
} from '@/lib/subscribe'

const navigation = [
  {
    title: 'Build',
    links: [
      {
        name: 'Documentation',
        href: 'https://docs.phala.com/?utm_source=phala.network&utm_medium=site-footer',
      },
      { name: 'dStack SDK', href: '/dstack' },
      {
        name: 'CLI',
        href: 'https://docs.phala.com/phala-cloud/phala-cloud-cli/overview',
      },
      { name: 'GitHub', href: 'https://github.com/Phala-Network/' },
      {
        name: 'Community',
        href: 'https://github.com/Phala-Network/phala-cloud-community/?utm_source=phala.network&utm_medium=site-footer',
      },
    ],
  },
  {
    title: 'Platform',
    links: [
      { name: 'Confidential AI Models', href: '/confidential-ai-models' },
      { name: 'Model Catalog', href: '/models' },
      { name: 'GPU TEE', href: '/gpu-tee' },
      { name: 'Confidential VM', href: '/confidential-vm' },
      { name: 'H100 GPU', href: '/gpu-tee/h100' },
      { name: 'H200 GPU', href: '/gpu-tee/h200' },
      { name: 'B300 GPU', href: '/gpu-tee/b300' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { name: 'Private AI Data', href: '/solutions/private-ai-data' },
      { name: 'Private AI Inference', href: '/solutions/private-ai-inference' },
      { name: 'Private Training', href: '/solutions/private-training' },
      { name: 'AI Agents', href: '/solutions/ai-agents' },
    ],
  },
  {
    title: 'Proof',
    links: [
      { name: 'By use case', href: '/success-stories' },
      {
        name: 'Financial Services',
        href: '/success-stories/financial-services',
      },
      { name: 'Healthcare', href: '/success-stories/healthcare-research' },
      { name: 'AI SaaS', href: '/success-stories/ai-saas-platform' },
      { name: 'Decentralized AI', href: '/success-stories/decentralized-ai' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { name: 'Explore Learn', href: '/learn' },
      { name: 'Research', href: '/research' },
      { name: 'Blog', href: '/blog' },
      { name: 'vs AWS Nitro', href: '/compare/phala-vs-aws-nitro' },
      { name: 'vs Google Cloud', href: '/compare/phala-vs-gcp' },
      { name: 'vs Tinfoil', href: '/compare/phala-vs-tinfoil' },
      {
        name: 'What is Confidential AI?',
        href: '/learn/what-is-confidential-ai',
      },
      { name: 'What is TEE?', href: '/learn/what-is-tee' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About', href: '/about' },
      { name: 'Partnerships', href: '/partnerships' },
      { name: 'Pricing', href: '/pricing' },
      { name: 'Contact', href: '/contact' },
      { name: 'Careers', href: 'https://wellfound.com/company/phala-network' },
      {
        name: 'Responsible Disclosure',
        href: 'https://github.com/Phala-Network/phala-blockchain/blob/master/docs/responsible-disclosure.md',
      },
    ],
  },
]

const socialLinks = [
  { name: 'Twitter', icon: FaXTwitter, href: 'https://x.com/PhalaNetwork' },
  {
    name: 'Discord',
    icon: FaDiscord,
    href: 'https://discord.com/invite/phala-network',
  },
  { name: 'Telegram', icon: FaTelegram, href: 'https://t.me/phalanetwork' },
  {
    name: 'YouTube',
    icon: FaYoutube,
    href: 'https://www.youtube.com/@PhalaNetwork',
  },
  {
    name: 'LinkedIn',
    icon: FaLinkedin,
    href: 'https://www.linkedin.com/company/phala-network',
  },
  { name: 'RSS', icon: FaRss, href: '/rss.xml' },
]

const SiteFooter: React.FC = () => {
  const localizedHref = useLocalizedHref()
  const translate = useT()
  const translateSource = useSourceT()
  const initialState: SubscribeState = { message: '', isError: false }
  const [state, formAction, isPending] = useActionState(subscribe, initialState)
  const [showMessages, setShowMessages] = useState(true)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SubscribeFormData>({
    resolver: zodResolver(subscribeSchema),
  })

  useEffect(() => {
    if (state.message) {
      setShowMessages(true)
    }
  }, [state.message])

  const resetState = () => {
    setShowMessages(false)
  }

  const onSubmit = async (data: SubscribeFormData) => {
    const formData = new FormData()
    formData.append('email', data.email)
    startTransition(() => {
      formAction(formData)
    })
  }

  return (
    <section className="v3-chrome border-phala-blue-300 border-t bg-phala-blue-100 py-10 text-foreground sm:py-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Logo and newsletter section */}
        <div className="grid gap-px border border-phala-blue-300 bg-phala-blue-300 lg:grid-cols-[minmax(280px,360px)_1fr]">
          <div className="flex w-full flex-col items-start bg-phala-blue-50 p-5 sm:p-6">
            <Logo url="/" className="mb-4">
              <LogoImageDesktop src="/home/logo.svg" alt="Phala" />
              <LogoImageMobile src="/home/logo.svg" alt="Phala" />
            </Logo>

            <p className="max-w-[280px] text-[15px] leading-6 text-foreground/70">
              {translate(
                'chrome.footer.tagline',
                'Private execution. Verifiable results.',
              )}
            </p>

            <div className="mt-auto w-full pt-8">
              <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-phala-blue-500">
                {translate('chrome.footer.newsletter', 'Newsletter')}
              </p>

              {/* Newsletter subscription */}
              <form onSubmit={handleSubmit(onSubmit)} className="w-full">
                <div className="flex w-full gap-2">
                  <Input
                    type="email"
                    autoComplete="email"
                    placeholder={translate(
                      'chrome.footer.emailPlaceholder',
                      'Your email',
                    )}
                    disabled={isPending}
                    className="border-phala-blue-300 bg-white/70"
                    {...register('email', {
                      onChange: resetState,
                    })}
                  />
                  <Button
                    type="submit"
                    disabled={isPending}
                    className="h-11 w-28 shrink-0"
                  >
                    {isPending ? (
                      <AiOutlineLoading3Quarters className="h-4 w-4 animate-spin" />
                    ) : (
                      translate('chrome.footer.subscribe', 'Subscribe')
                    )}
                  </Button>
                </div>

                {/* Validation error */}
                {errors.email && (
                  <div className="mt-2 text-[13px] text-red-600 dark:text-red-400">
                    {errors.email.message}
                  </div>
                )}

                {/* Success message */}
                {state.message && !state.isError && showMessages && (
                  <div className="mt-2 text-[13px] text-green-700 dark:text-green-400">
                    {state.message}
                  </div>
                )}

                {/* Server error message */}
                {state.message && state.isError && showMessages && (
                  <div className="mt-2 text-[13px] text-red-600 dark:text-red-400">
                    {state.message}
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Navigation Section */}
          <div className="w-full bg-phala-blue-50 p-5 sm:p-6">
            <nav className="grid w-full grid-cols-2 gap-x-7 gap-y-7 md:grid-cols-3 xl:grid-cols-5">
              {navigation.map((section) => (
                <div key={section.title} className="min-w-[140px]">
                  <h2 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-phala-blue-500">
                    {translateSource(section.title)}
                  </h2>
                  <ul className="space-y-1 text-[14px] leading-5">
                    {section.links.map((link) => {
                      const isExternal = link.href.startsWith('http')
                      return (
                        <li key={link.name}>
                          {isExternal ? (
                            <a
                              href={link.href}
                              className="inline-block py-0.5 text-foreground/72 transition-colors duration-200 hover:text-phala-blue-900 active:text-primary"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {translateSource(link.name)}
                            </a>
                          ) : (
                            <Link
                              href={localizedHref(link.href)}
                              className="inline-block py-0.5 text-foreground/72 transition-colors duration-200 hover:text-phala-blue-900 active:text-primary"
                            >
                              {translateSource(link.name)}
                            </Link>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-5 grid gap-px border border-phala-blue-300 bg-phala-blue-300 sm:grid-cols-[1fr_auto]">
          <div className="flex items-center bg-phala-blue-50 p-4">
            <div className="flex h-8 w-[190px] items-center justify-center">
              <iframe
                title="Phala Status"
                className="scheme-light"
                src="https://status.phala.network/badge?theme=light"
                loading="lazy"
                width="190"
                height="30"
              />
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-start gap-1 bg-phala-blue-50 p-3 sm:justify-end">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={localizedHref(link.href)}
                aria-label={`Visit our ${link.name} page`}
                className="border border-transparent p-2 text-foreground/65 transition duration-200 hover:border-phala-blue-300 hover:bg-white/55 hover:text-phala-blue-900 active:bg-phala-blue-200"
                rel="noopener noreferrer"
                target="_blank"
              >
                <link.icon className="size-6" />
              </a>
            ))}
          </div>
        </div>

        <p
          suppressHydrationWarning
          className="mt-5 text-[13px] text-foreground/62 max-sm:text-center sm:pl-1"
        >
          © {new Date().getFullYear()}{' '}
          {translate(
            'chrome.footer.copyright',
            'Hashforest Technology. All rights reserved.',
          )}{' '}
          <Link
            href={localizedHref('/privacy')}
            className="text-foreground underline underline-offset-4 transition-colors hover:text-phala-blue-900"
          >
            {translate('chrome.footer.privacy', 'Privacy')}
          </Link>
          {' • '}
          <Link
            href={localizedHref('/terms')}
            className="text-foreground underline underline-offset-4 transition-colors hover:text-phala-blue-900"
          >
            {translate('chrome.footer.terms', 'Terms')}
          </Link>
        </p>
      </div>
    </section>
  )
}

export default SiteFooter
