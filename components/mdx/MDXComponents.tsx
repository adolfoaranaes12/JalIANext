import React from 'react'
import FAQSection from '@/components/blog/FAQSection'
import HowToSection from '@/components/blog/HowToSection'
import Callout from '@/components/mdx/Callout'

// Helper function to safely extract text content from children
const getTextContent = (children: any): string => {
  if (typeof children === 'string') {
    return children
  }
  if (Array.isArray(children)) {
    return children.map(getTextContent).join('')
  }
  if (children && typeof children === 'object' && children.props) {
    return getTextContent(children.props.children)
  }
  return ''
}

// Helper function to generate safe ID from text
const generateId = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

// Anchor link component for headings
const AnchorLink = ({ id }: { id: string }) => (
  <a
    href={`#${id}`}
    className="absolute -left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-gray-400 hover:text-blue-600 dark:text-gray-500 dark:hover:text-blue-400"
    aria-label={`Link to ${id}`}
  >
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M9.99 0C4.47 0 0 4.48 0 10s4.47 10 9.99 10C15.52 20 20 15.52 20 10S15.52 0 9.99 0zM10 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" clipRule="evenodd" />
    </svg>
  </a>
)

export const mdxComponents = {
  // Enhanced heading styles with better hierarchy and spacing for SEO
  h1: (p: any) => {
    const textContent = getTextContent(p.children)
    const id = generateId(textContent)
    return (
      <h1 
        id={id}
        className="mt-12 mb-6 text-3xl md:text-4xl font-bold leading-tight bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent" 
        {...p} 
      />
    )
  },
  h2: (p: any) => {
    const textContent = getTextContent(p.children)
    const id = generateId(textContent)
    return (
      <div className="relative group">
        <AnchorLink id={id} />
        <h2 
          id={id}
          className="mt-10 mb-5 text-2xl md:text-3xl font-bold leading-tight text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-3" 
          {...p} 
        />
      </div>
    )
  },
  h3: (p: any) => {
    const textContent = getTextContent(p.children)
    const id = generateId(textContent)
    return (
      <div className="relative group">
        <AnchorLink id={id} />
        <h3 
          id={id}
          className="mt-8 mb-4 text-xl md:text-2xl font-semibold leading-tight text-gray-800 dark:text-gray-100" 
          {...p} 
        />
      </div>
    )
  },
  h4: (p: any) => {
    const textContent = getTextContent(p.children)
    const id = generateId(textContent)
    return (
      <div className="relative group">
        <AnchorLink id={id} />
        <h4 
          id={id}
          className="mt-6 mb-3 text-lg md:text-xl font-semibold leading-tight text-gray-700 dark:text-gray-200" 
          {...p} 
        />
      </div>
    )
  },
  
  // Enhanced paragraph styling for better readability
  p: (p: any) => (
    <p className="mb-6 text-base leading-relaxed text-gray-700 dark:text-gray-300" {...p} />
  ),
  
  // Figures and captions
  figure: (p: any) => (
    <figure className="my-6" {...p} />
  ),
  figcaption: (p: any) => (
    <figcaption className="mt-2 text-sm text-gray-500 dark:text-gray-400" {...p} />
  ),
  hr: () => <hr className="my-7 border-t border-gray-200 dark:border-gray-700" />, 

  // Enhanced list styling with better spacing
  ul: (p: any) => (
    <ul className="mb-6 space-y-2 text-base text-gray-700 dark:text-gray-300" {...p} />
  ),
  ol: (p: any) => (
    <ol className="mb-6 space-y-2 text-base text-gray-700 dark:text-gray-300" {...p} />
  ),
  li: (p: any) => (
    <li className="leading-relaxed" {...p} />
  ),
  
  // Enhanced blockquote styling for better visual hierarchy
  blockquote: (p: any) => (
    <blockquote className="my-8 border-l-4 border-blue-500 pl-6 italic text-base text-gray-600 dark:text-gray-400 bg-blue-50 dark:bg-blue-900/20 py-4 rounded-r-md" {...p} />
  ),
  
  // Enhanced code styling for better readability
  pre: (p: any) => (
    <pre className="my-8 bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto shadow-sm border border-gray-800" {...p} />
  ),
  code: (p: any) => (
    <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm font-mono text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700" {...p} />
  ),
  
  // Enhanced link styling for better accessibility
  a: (p: any) => (
    <a className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline decoration-2 underline-offset-2 transition-colors duration-200 font-medium" {...p} />
  ),
  
  // Enhanced table styling for better readability
  table: (p: any) => (
    <div className="my-8 overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden shadow-sm" {...p} />
    </div>
  ),
  th: (p: any) => (
    <th className="bg-gray-100 dark:bg-gray-800 text-left p-4 font-semibold text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-600 text-sm" {...p} />
  ),
  td: (p: any) => (
    <td className="p-4 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm" {...p} />
  ),
  
  // Enhanced image styling with better accessibility
  img: (p: any) => (
    <img className="my-8 rounded-lg shadow-sm max-w-full h-auto" {...p} />
  ),
  
  // Enhanced strong/bold styling for better emphasis
  strong: (p: any) => (
    <strong className="font-semibold text-gray-900 dark:text-white" {...p} />
  ),
  
  // Enhanced emphasis styling
  em: (p: any) => (
    <em className="italic text-gray-800 dark:text-gray-200" {...p} />
  ),
  
  // Custom components
  Callout,
  FAQSection,
  HowToSection
}
