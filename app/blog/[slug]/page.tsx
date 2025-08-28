import { allPosts } from '@/../../.contentlayer/generated'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import MDXRenderer from '@/components/mdx/MDXRenderer'
import { 
  jsonLdForArticle, 
  jsonLdForBreadcrumbList, 
  jsonLdForOrganization 
} from '@/lib/seo/jsonld'
import ParallaxHeader from '@/components/blog/ParallaxHeader'

type Props = { params: { slug: string } }

export async function generateStaticParams() {
  return allPosts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = allPosts.find(p => p.slug === params.slug)
  if (!post) return {}
  
  return {
    title: `${post.title} | AI FrontDesk Blog`,
    description: post.description,
    keywords: post.tags?.join(', '),
    authors: [{ name: post.author || 'AI FrontDesk Team' }],
    openGraph: { 
      title: post.title, 
      description: post.description, 
      type: 'article', 
      images: post.cover ? [post.cover] : [],
      authors: [post.author || 'AI FrontDesk Team'],
      publishedTime: post.date,
      tags: post.tags
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: post.cover ? [post.cover] : []
    },
    alternates: { canonical: `/blog/${post.slug}` }
  }
}

export default function PostPage({ params }: Props) {
  const post = allPosts.find(p => p.slug === params.slug)
  if (!post) return notFound()

  // Breadcrumb data
  const breadcrumbs = [
    { name: 'Home', url: 'https://aifrontdesk.com' },
    { name: 'Blog', url: 'https://aifrontdesk.com/blog' },
    { name: post.title, url: `https://aifrontdesk.com/blog/${post.slug}` }
  ]

  return (
    <main className="mx-auto max-w-3xl px-4 md:px-6 pb-16">
      <ParallaxHeader cover={post.cover} title={post.title} description={post.description} date={post.date} />
      <article className="prose prose-zinc dark:prose-invert mt-8">
        {/* Enhanced Article Schema */}
        <script 
          type="application/ld+json" 
          dangerouslySetInnerHTML={{ 
            __html: JSON.stringify(jsonLdForArticle({
              title: post.title, 
              description: post.description, 
              datePublished: post.date, 
              url: `https://aifrontdesk.com/blog/${post.slug}`,
              author: post.author,
              tags: post.tags,
              cover: post.cover
            })) 
          }} 
        />
        
        {/* Breadcrumb Schema */}
        <script 
          type="application/ld+json" 
          dangerouslySetInnerHTML={{ 
            __html: JSON.stringify(jsonLdForBreadcrumbList(breadcrumbs)) 
          }} 
        />
        
        {/* Organization Schema */}
        <script 
          type="application/ld+json" 
          dangerouslySetInnerHTML={{ 
            __html: JSON.stringify(jsonLdForOrganization()) 
          }} 
        />
        
        <MDXRenderer code={post.body.code} />
      </article>
    </main>
  )
}
