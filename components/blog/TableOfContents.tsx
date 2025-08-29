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
    <div className="toc__card">
      <h3>On this page</h3>
      <nav id="tocNav">
        {headings.map((heading, index) => (
          <button
            key={`${heading.id}-${index}`}
            onClick={() => scrollToHeading(heading.id)}
            onKeyDown={(e) => handleKeyDown(e, heading.id)}
            className={activeId === heading.id ? 'active' : ''}
            style={{ paddingLeft: `${(heading.level - 2) * 12 + 8}px` }}
            aria-current={activeId === heading.id ? 'location' : undefined}
            aria-label={`Go to ${heading.text}`}
            tabIndex={0}
          >
            {heading.text}
          </button>
        ))}
      </nav>
    </div>
  )
}
