'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface ParallaxHeaderProps {
  cover?: string
  title: string
  description?: string
  date: string
  author?: string
  readTime?: string
}

export default function ParallaxHeader({ 
  cover, 
  title, 
  description, 
  date, 
  author = "AI FrontDesk Team",
  readTime = "6 min read"
}: ParallaxHeaderProps) {
  // Format date to match demo exactly: "Jan 15, 2025"
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const month = date.toLocaleDateString('en-US', { month: 'short' })
    const day = date.getDate()
    const year = date.getFullYear()
    return `${month} ${day}, ${year}`
  }

  return (
    <motion.header 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="hero"
      role="banner" 
      aria-label="Article hero"
    >
      {cover && (
        <Image 
          src={cover} 
          alt={title} 
          fill 
          priority 
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
        />
      )}
      
      <div className="hero__inner">
        <div className="hero__content">
          <nav className="crumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span className="sep">/</span>
            <a href="/blog">Blog</a> <span className="sep">/</span>
            <span aria-current="page">From SEO to AEO</span>
          </nav>
          <h1>{title}</h1>
          {description && (
            <p className="desc">{description}</p>
          )}
          <div className="meta">
            <span className="chip">👤 {author}</span>
            <span className="chip">📅 {formatDate(date)}</span>
            <span className="chip">⏱ {readTime}</span>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
