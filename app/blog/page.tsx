import { allPosts } from '@/../../.contentlayer/generated'
import { Metadata } from 'next'
import BlogGrid from '@/components/blog/BlogGrid'
import BlogSearch from '@/components/blog/BlogSearch'
import { jsonLdForOrganization } from '@/lib/seo/jsonld'

export const metadata: Metadata = {
  title: 'Blog | AI FrontDesk - AI Customer Service Insights',
  description: 'Explore insights, playbooks, and stories about AI-powered customer service, automation, and modern business strategies.',
  keywords: 'AI customer service, automation, business insights, customer support, AI technology',
  openGraph: {
    title: 'Blog | AI FrontDesk',
    description: 'Insights, playbooks, and stories about AI-powered customer service',
    type: 'website',
    url: 'https://aifrontdesk.com/blog',
    images: ['/images/og-card.png']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog | AI FrontDesk',
    description: 'Insights, playbooks, and stories about AI-powered customer service'
  },
  alternates: { canonical: '/blog' }
}

export default function BlogIndex() {
  const posts = [...allPosts].sort((a, b) => +new Date(b.date) - +new Date(a.date))

  return (
    <main className="mx-auto max-w-6xl px-4 md:px-6 py-8">
      {/* Organization Schema for the blog page */}
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ 
          __html: JSON.stringify(jsonLdForOrganization()) 
        }} 
      />
      
      <header className="mb-12 text-center">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Explore Our Articles</h1>
        <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto mb-8">
          Find the perfect story that resonates with you. Search by title, author, or category.
        </p>
      </header>

      <div className="mb-16">
        <BlogSearch posts={posts} />
      </div>
      
      <div className="relative">
        {/* Optional: Subtle divider line */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-neutral-300 dark:via-neutral-600 to-transparent"></div>
        
        <div className="pt-8">
          <BlogGrid posts={posts} />
        </div>
      </div>
    </main>
  )
}
