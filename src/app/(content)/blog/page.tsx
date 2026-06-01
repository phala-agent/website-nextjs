import { defaultLocale } from '@/i18n/config'
import { BlogIndexPage, generateBlogMetadata } from './blog-page'

export const revalidate = 3600

export const generateMetadata = () => generateBlogMetadata(defaultLocale)

export default function BlogPage() {
  return <BlogIndexPage locale={defaultLocale} />
}
