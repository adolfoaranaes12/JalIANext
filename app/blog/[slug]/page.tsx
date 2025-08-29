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
      
      {/* Enhanced Header */}
      <ParallaxHeader 
        cover={post.cover} 
        title={post.title} 
        description={post.description} 
        date={post.date}
        author={post.author}
        readTime="5 min read"
      />
      
      {/* Article Content with Clean Reading Layout */}
      <div className="blog-wrap pb-12">
        {/* Social Share moved inside article to match demo layout */}
        
        {/* Two Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,720px)_260px] gap-8">
          {/* Main Reading Column */}
          <article>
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
            <div className="mb-4">
              <SocialShare 
                title={post.title}
                url={`https://aifrontdesk.com/blog/${post.slug}`}
                description={post.description}
              />
            </div>

            {/* Enhanced MDX Content */}
            <div className="not-prose bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/60 dark:border-gray-700/60 p-6 md:p-8 blog-post-content">
              <MDXRenderer code={post.body.code} />
            </div>
          </article>
          
          {/* Table of Contents - Sticky Aside */}
          <aside className="hidden lg:block">
            <TableOfContents />
          </aside>
        </div>
        
        {/* Article Footer */}
        <footer className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span>Written by {post.author || 'AI FrontDesk Team'}</span>
              <span>•</span>
              <span>{new Date(post.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            
            {post.tags && post.tags.length > 0 && (
              <div className="flex items-center gap-2 blog-post-tags">
                <span className="text-sm text-gray-500 dark:text-gray-400">Tags:</span>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 text-[12px] font-medium rounded-full border bg-blue-500/10 border-blue-500/30 text-blue-800 dark:text-blue-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </footer>
      </div>
    </main>
  )
}
