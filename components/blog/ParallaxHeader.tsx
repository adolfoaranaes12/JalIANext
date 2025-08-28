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
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-12 pb-8 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm text-gray-500 dark:text-gray-400">
            <ol className="flex items-center space-x-2">
              <li><a href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Home</a></li>
              <li>/</li>
              <li><a href="/blog" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Blog</a></li>
              <li>/</li>
              <li className="text-gray-700 dark:text-gray-300 truncate max-w-xs">{title}</li>
            </ol>
          </nav>

          {/* Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent mb-4"
          >
            {title}
          </motion.h1>

          {/* Description */}
          {description && (
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-6 max-w-3xl"
            >
              {description}
            </motion.p>
          )}

          {/* Meta information */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400"
          >
            <div className="flex items-center gap-1.5">
              <UserIcon className="w-3.5 h-3.5" />
              <span className="font-medium">{author}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>{new Date(date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ClockIcon className="w-3.5 h-3.5" />
              <span>{readTime}</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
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
      
      {/* Enhanced gradient overlay for better contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
      
      {/* Content */}
      <div className="absolute inset-0 flex items-end">
        <div className="w-full p-6 md:p-8">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <motion.nav 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-4 text-sm text-white/90"
            >
              <ol className="flex items-center space-x-2">
                <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                <li>/</li>
                <li><a href="/blog" className="hover:text-white transition-colors">Blog</a></li>
                <li>/</li>
                <li className="text-white truncate max-w-xs">{title}</li>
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
              className="flex flex-wrap items-center gap-4 text-sm text-white/90"
            >
              <div className="flex items-center gap-1.5">
                <UserIcon className="w-3.5 h-3.5" />
                <span className="font-medium">{author}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CalendarIcon className="w-3.5 h-3.5" />
                <span>{new Date(date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ClockIcon className="w-3.5 h-3.5" />
                <span>{readTime}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
