import React from 'react'
import FAQSection from '@/components/blog/FAQSection'
import HowToSection from '@/components/blog/HowToSection'

export const mdxComponents = {
  h2: (p: any) => <h2 className="mt-10 mb-4 text-3xl font-semibold" {...p} />,
  h3: (p: any) => <h3 className="mt-8 mb-3 text-2xl font-semibold" {...p} />,
  pre: (p: any) => <pre className="bg-neutral-900 text-neutral-100 p-4 rounded-xl overflow-x-auto mb-6" {...p} />,
  code: (p: any) => <code className="bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded" {...p} />,
  a: (p: any) => <a className="underline decoration-2 underline-offset-2 hover:opacity-80" {...p} />,
  FAQSection,
  HowToSection
}
