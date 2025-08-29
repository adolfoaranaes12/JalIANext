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

export const mdxComponents = {
  // Enhanced heading styles matching demo exactly
  h1: (p: any) => {
    const textContent = getTextContent(p.children)
    const id = generateId(textContent)
    return (
      <h1 
        id={id}
        className="scroll-mt font-weight-800 leading-tight m-0 mb-1.5 text-clamp-28-44 text-balance" 
        {...p} 
      />
    )
  },
  h2: (p: any) => {
    const textContent = getTextContent(p.children)
    const id = generateId(textContent)
    return (
      <h2 
        id={id}
        className="scroll-mt text-28 leading-tight m-10.5 mb-1.5" 
        {...p} 
      />
    )
  },
  h3: (p: any) => {
    const textContent = getTextContent(p.children)
    const id = generateId(textContent)
    return (
      <h3 
        id={id}
        className="scroll-mt text-20 m-6 mb-1.5" 
        {...p} 
      />
    )
  },
  h4: (p: any) => {
    const textContent = getTextContent(p.children)
    const id = generateId(textContent)
    return (
      <h4 
        id={id}
        className="scroll-mt text-lg font-semibold leading-tight text-gray-700 dark:text-gray-200" 
        {...p} 
      />
    )
  },
  
  // Enhanced paragraph styling matching demo
  p: (p: any) => (
    <p className="m-4 text-gray-700 dark:text-gray-300" {...p} />
  ),
  
  // Figures and captions matching demo
  figure: (p: any) => (
    <figure className="figure" {...p} />
  ),
  figcaption: (p: any) => (
    <figcaption className="text-14 text-muted mt-2" {...p} />
  ),
  hr: () => <hr className="my-7 border-t border-gray-200 dark:border-gray-700" />, 

  // Enhanced list styling matching demo
  ul: (p: any) => (
    <ul className="m-4 pl-5.5" {...p} />
  ),
  ol: (p: any) => (
    <ol className="m-4 pl-5.5" {...p} />
  ),
  li: (p: any) => (
    <li className="m-1.5 text-gray-700 dark:text-gray-300" {...p} />
  ),
  
  // Enhanced blockquote styling
  blockquote: (p: any) => (
    <blockquote className="my-8 border-l-4 border-blue-500 pl-6 italic text-base text-gray-600 dark:text-gray-400 bg-blue-50 dark:bg-blue-900/20 py-4 rounded-r-md" {...p} />
  ),
  
  // Enhanced code styling matching demo exactly
  pre: (p: any) => (
    <pre className="bg-0b1220 border border-border rounded-14 p-4 overflow-auto" {...p} />
  ),
  code: (p: any) => (
    <code className="bg-0f172a px-1.5 py-0.5 rounded-6 text-0.95em" {...p} />
  ),
  
  // Enhanced link styling matching demo
  a: (p: any) => (
    <a className="underline decoration-2 underline-offset-4" {...p} />
  ),
  
  // Enhanced table styling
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
  
  // Enhanced image styling
  img: (p: any) => (
    <img className="my-8 rounded-lg shadow-sm max-w-full h-auto" {...p} />
  ),
  
  // Enhanced strong/bold styling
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
