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
import ReadingProgress from '@/components/blog/ReadingProgress'
import TableOfContents from '@/components/blog/TableOfContents'
import SocialShare from '@/components/blog/SocialShare'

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

  // Format date to match demo exactly: "Jan 15, 2025"
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const month = date.toLocaleDateString('en-US', { month: 'short' })
    const day = date.getDate()
    const year = date.getFullYear()
    return `${month} ${day}, ${year}`
  }

  // Breadcrumb data
  const breadcrumbs = [
    { name: 'Home', url: 'https://aifrontdesk.com' },
    { name: 'Blog', url: 'https://aifrontdesk.com/blog' },
    { name: post.title, url: `https://aifrontdesk.com/blog/${post.slug}` }
  ]

  return (
    <main className="blog-post-page min-h-screen bg-white dark:bg-gray-900">
      {/* Reading Progress Bar */}
      <ReadingProgress />
      
      {/* Article Content with Clean Reading Layout */}
      <div className="blog-wrap hero-outer">
        {/* Enhanced Header */}
        <ParallaxHeader 
          cover={post.cover} 
          title={post.title} 
          description={post.description} 
          date={post.date}
          author={post.author}
          readTime="6 min read"
        />
      </div>
      
      <main className="blog-wrap" role="main">
        <section className="grid" aria-label="Article layout">
          {/* Main Reading Column */}
          <article className="card prose" id="article">
            {/* JSON-LD Schema Blocks - Grouped together */}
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
            
            <script 
              type="application/ld+json" 
              dangerouslySetInnerHTML={{ 
                __html: JSON.stringify(jsonLdForBreadcrumbList(breadcrumbs)) 
              }} 
            />
            
            <script 
              type="application/ld+json" 
              dangerouslySetInnerHTML={{ 
                __html: JSON.stringify(jsonLdForOrganization()) 
              }} 
            />
            
            {/* Compact share row */}
            <div className="share" aria-label="Share this article">
              <SocialShare 
                title={post.title}
                url={`https://aifrontdesk.com/blog/${post.slug}`}
                description={post.description}
              />
            </div>

            {/* TL;DR Callout */}
            <p className="callout">
              <strong>TL;DR:</strong> Keep a calm reading column, consistent headings, scannable blocks, and emit <em>Article</em> + <em>FAQ</em> JSON-LD. Your content becomes easy to read—and easy to quote.
            </p>

            {/* Enhanced MDX Content */}
            <MDXRenderer code={post.body.code} />
            
            {/* Article Footer */}
            <hr style={{border: 'none', borderTop: '1px solid var(--border)', margin: '28px 0'}} />
            
            <div aria-label="Article footer meta">
              <div style={{fontSize: '14px', color: 'var(--muted)'}}>
                Written by {post.author || 'AI FrontDesk Team'} • {formatDate(post.date)}
              </div>
              
              {post.tags && post.tags.length > 0 && (
                <div className="tags">
                  {post.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="tag"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </article>
          
          {/* Table of Contents - Sticky Aside */}
          <aside className="toc">
            <TableOfContents />
          </aside>
        </section>
      </main>
    </main>
  )
}
