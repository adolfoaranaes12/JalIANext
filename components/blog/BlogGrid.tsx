'use client'
import { motion } from 'framer-motion'
import { Post } from '@/../../.contentlayer/generated'
import BlogPostCard from './BlogPostCard'

interface BlogGridProps {
  posts: Post[]
}

export default function BlogGrid({ posts }: BlogGridProps) {
  const container = { 
    hidden: { opacity: 0 }, 
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.1
      } 
    } 
  }

  return (
    <motion.div 
      variants={container} 
      initial="hidden" 
      animate="visible"
      className="blog-grid"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(1, 1fr)',
        gap: '1.5rem',
        maxWidth: '72rem',
        margin: '0 auto'
      }}
    >
      {posts.map((post) => (
        <BlogPostCard key={post._id} post={post} />
      ))}
    </motion.div>
  )
}
