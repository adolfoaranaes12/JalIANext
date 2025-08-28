'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Post } from '@/../../.contentlayer/generated'
import { CalendarIcon, ClockIcon } from '@heroicons/react/24/outline'

interface BlogPostCardProps {
  post: Post
}

export default function BlogPostCard({ post }: BlogPostCardProps) {
  const wordCount = post.body.raw.split(' ').length
  const readTime = Math.ceil(wordCount / 200)
  const primaryTag = post.tags?.[0] || 'Article'

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="blog-card"
      style={{ height: '100%' }}
    >
      <Link href={post.url} style={{ display: 'block', height: '100%' }}>
        <div 
          className="blog-card-inner"
          style={{
            backgroundColor: 'var(--card-bg)',
            borderRadius: '0.5rem',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
            border: '1px solid var(--border-color)',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            transition: 'all 0.3s ease'
          }}
        >
          {/* Image Container */}
          <div 
            style={{
              position: 'relative',
              aspectRatio: '16/10',
              overflow: 'hidden'
            }}
          >
            {post.cover ? (
              <Image 
                src={post.cover} 
                alt={post.title}
                fill 
                style={{ objectFit: 'cover' }}
              />
            ) : (
              <div style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{ color: 'white', fontSize: '1.25rem', fontWeight: 'bold' }}>AI</span>
              </div>
            )}
            
            {/* Tag Overlay */}
            <div style={{ position: 'absolute', top: '0.5rem', left: '0.5rem' }}>
              <span style={{
                display: 'inline-block',
                padding: '0.25rem 0.5rem',
                fontSize: '0.75rem',
                fontWeight: '500',
                color: 'white',
                backgroundColor: '#8b5cf6',
                borderRadius: '9999px',
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
              }}>
                {primaryTag}
              </span>
            </div>
          </div>

          {/* Content */}
          <div style={{
            padding: '1rem',
            flex: '1',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {/* Metadata */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)',
              marginBottom: '0.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <CalendarIcon style={{ width: '0.75rem', height: '0.75rem' }} />
                <span>{new Date(post.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'short', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <ClockIcon style={{ width: '0.75rem', height: '0.75rem' }} />
                <span>{readTime} min read</span>
              </div>
            </div>

            {/* Title */}
            <h3 style={{
              fontSize: '1rem',
              fontWeight: '600',
              color: 'var(--text-primary)',
              lineHeight: '1.25',
              marginBottom: '0.5rem',
              display: '-webkit-box',
              WebkitLineClamp: '2',
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
              {post.title}
            </h3>

            {/* Description */}
            <p style={{
              fontSize: '0.875rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.5',
              marginBottom: '0.75rem',
              flex: '1',
              display: '-webkit-box',
              WebkitLineClamp: '2',
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
              {post.description}
            </p>

            {/* Read More Link */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: 'var(--text-secondary)',
              marginTop: 'auto'
            }}>
              <span>Read article</span>
              <svg style={{ width: '1rem', height: '1rem', marginLeft: '0.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
