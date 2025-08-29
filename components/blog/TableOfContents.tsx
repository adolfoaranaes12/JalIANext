'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ListBulletIcon } from '@heroicons/react/24/outline'

interface TOCItem {
  id: string
  text: string
  level: number
  originalId?: string
}

export default function TableOfContents() {
  const [headings, setHeadings] = useState<TOCItem[]>([])
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('h2, h3, h4')) as HTMLElement[]

    const used = new Set<string>()
    const toSlug = (text: string) => text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-')

    const items: TOCItem[] = nodes.map((node, index) => {
      const text = node.textContent || ''
      const originalId = node.id || ''

      let slug = originalId || toSlug(text)
      // ensure uniqueness within the page
      while (used.has(slug)) {
        slug = `${slug}-${index}`
      }
      used.add(slug)

      // apply id to the node if needed
      if (!node.id || node.id !== slug) node.id = slug

      return {
        id: slug,
        text,
        level: parseInt(node.tagName.charAt(1)),
        originalId
      }
    }).filter(item => item.id && item.text)

    setHeadings(items)

    // Intersection Observer for active heading
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { 
        rootMargin: '-20% 0px -35% 0px',
        threshold: 0.1
      }
    )

    items.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      // Add offset for sticky header
      const offset = 100
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
      
      // Update active state
      setActiveId(id)
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent, id: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      scrollToHeading(id)
    }
  }

  if (headings.length === 0) return null

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-24 max-w-xs"
    >
      <div className="rounded-xl p-4 shadow-lg border border-gray-200/60 dark:border-gray-700/60 bg-white/80 dark:bg-gray-800/70 backdrop-blur">
        <div className="flex items-center gap-2 mb-3">
          <ListBulletIcon className="w-4 h-4 text-blue-600" />
          <h3 className="font-medium text-gray-900 dark:text-white text-sm">On this page</h3>
        </div>
        
        <nav 
          className="space-y-1"
          aria-label="Table of contents"
          role="navigation"
        >
          {headings.map((heading, index) => (
            <button
              key={`${heading.id}-${index}`}
              onClick={() => scrollToHeading(heading.id)}
              onKeyDown={(e) => handleKeyDown(e, heading.id)}
              className={`group relative w-full text-left pl-2 pr-2 py-1.5 rounded-lg text-xs transition-all duration-200 hover:bg-gray-50/60 dark:hover:bg-gray-700/60 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 ${
                activeId === heading.id
                  ? 'bg-violet-500/15 text-violet-700 dark:text-violet-300 font-medium'
                  : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
              style={{ paddingLeft: `${(heading.level - 2) * 8 + 14}px` }}
              aria-current={activeId === heading.id ? 'location' : undefined}
              aria-label={`Go to ${heading.text}`}
              tabIndex={0}
            >
              {/* Active marker */}
              <span className={`absolute left-0 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full transition-colors ${activeId === heading.id ? 'bg-violet-600 dark:bg-violet-400' : 'bg-gray-300 dark:bg-gray-600'}`} />
              {heading.text}
            </button>
          ))}
        </nav>
        
        {/* Accessibility info */}
        <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Use Tab to navigate, Enter to jump to section
          </p>
        </div>
      </div>
    </motion.div>
  )
}
