'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { CalendarIcon, ClockIcon, UserIcon } from '@heroicons/react/24/outline'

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
  readTime = "5 min read"
}: ParallaxHeaderProps) {
  if (!cover) {
    return (
      <motion.header 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="hero"
        role="banner" 
        aria-label="Article hero"
      >
        <div className="hero__inner">
          <div className="hero__content">
            <nav className="crumb" aria-label="Breadcrumb">
              <a href="/">Home</a> <span className="sep">/</span>
              <a href="/blog">Blog</a> <span className="sep">/</span>
              <span aria-current="page" className="truncate max-w-[180px] sm:max-w-xs">{title}</span>
            </nav>
            <h1 className="text-white font-extrabold leading-tight mb-2 drop-shadow-lg text-balance text-3xl md:text-4xl lg:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="text-white/90 mt-2 text-lg md:text-xl leading-relaxed max-w-3xl drop-shadow">
                {description}
              </p>
            )}
            <div className="meta mt-4">
              <span className="chip">
                <UserIcon className="w-4 h-4" />
                <span className="font-medium">{author}</span>
              </span>
              <span className="chip">
                <CalendarIcon className="w-4 h-4" />
                <span>{new Date(date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </span>
              <span className="chip">
                <ClockIcon className="w-4 h-4" />
                <span>{readTime}</span>
              </span>
            </div>
          </div>
        </div>
      </motion.header>
    )
  }

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative h-[45vh] min-h-[350px] w-full overflow-hidden rounded-xl mb-10 shadow-xl"
    >
      <Image 
        src={cover} 
        alt={title} 
        fill 
        priority 
        className="object-cover"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
      />
      
      {/* Decorative shapes */}
      <div className="pointer-events-none absolute -right-24 -top-20 w-[28rem] h-[28rem] rounded-full bg-gradient-to-br from-violet-500/30 to-blue-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 w-[28rem] h-[28rem] rounded-full bg-gradient-to-br from-blue-500/30 to-violet-500/30 blur-3xl" />

      {/* Enhanced gradient overlay for better contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
      
      {/* Content */}
      <div className="absolute inset-0 flex items-end">
        <div className="w-full p-6 md:p-8">
          <div className="max-w-5xl mx-auto">
            {/* Breadcrumb */}
            <motion.nav 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="crumb mb-3"
            >
              <ol className="flex items-center space-x-2">
                <li><a href="/">Home</a></li>
                <li className="sep">/</li>
                <li><a href="/blog">Blog</a></li>
                <li className="sep">/</li>
                <li className="text-white truncate max-w-xs" aria-current="page">{title}</li>
              </ol>
            </motion.nav>

            {/* Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-3 drop-shadow-lg"
            >
              {title}
            </motion.h1>

            {/* Description */}
            {description && (
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-base md:text-lg text-white/95 leading-relaxed mb-4 max-w-3xl drop-shadow"
              >
                {description}
              </motion.p>
            )}

            {/* Meta information */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="meta"
            >
              <span className="chip"><UserIcon className="w-4 h-4" /> {author}</span>
              <span className="chip"><CalendarIcon className="w-4 h-4" /> {new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              <span className="chip"><ClockIcon className="w-4 h-4" /> {readTime}</span>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
