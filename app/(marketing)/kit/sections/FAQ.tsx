'use client'
import React, { useState } from 'react'

/**
 * Tiny Design Primitives
 */
function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

const Section = ({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) => (
  <section id={id} className={cn('kit-section', className)}>{children}</section>
)

const Glass = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div className={cn('kit-glass', className)}>
    {children}
  </div>
)

interface FAQItem {
  question: string
  answer: string
}

interface FAQProps {
  items: FAQItem[]
}

export default function FAQ({ items }: FAQProps) {
  const [openIndex, setOpenIndex] = useState(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index)
  }

  return (
    <Section className="kit-py-14 kit-animate-fade-in-up kit-animate-delay-1500">
      <div className="kit-mx-auto kit-max-w-4xl">
        <h2 className="kit-text-center kit-text-3xl kit-font-bold kit-text-white kit-mb-12">Frequently Asked Questions</h2>
        <div className="kit-space-y-4">
          {items.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <Glass key={index} className={cn(
                "kit-overflow-hidden kit-transition-all kit-duration-300 kit-hover-lift",
                index === 0 && "kit-glow-attention"
              )}>
                <button
                  onClick={() => toggleFAQ(index)}
                  className="kit-w-full kit-text-left kit-p-6 kit-flex kit-items-center kit-justify-between kit-cursor-pointer kit-transition-all kit-duration-300"
                >
                  <div className="kit-flex kit-items-center kit-gap-3">
                    {index === 0 && <span className="kit-text-red-400">🛡</span>}
                    <h3 className="kit-text-lg kit-font-semibold kit-text-white">{item.question}</h3>
                  </div>
                  <span className="kit-text-2xl kit-text-white-70 kit-transition-all kit-duration-300 kit-font-mono kit-w-6 kit-h-6 kit-flex kit-items-center kit-justify-center">
                    <span className={cn(
                      "kit-transition-all kit-duration-300 kit-transform kit-origin-center",
                      isOpen ? "kit-rotate-45 kit-scale-110" : "kit-rotate-0 kit-scale-100"
                    )}>
                      {isOpen ? "×" : "+"}
                    </span>
                  </span>
                </button>
                <div className={cn(
                  "kit-overflow-hidden kit-transition-all kit-duration-300",
                  isOpen ? "kit-max-h-96 kit-opacity-100" : "kit-max-h-0 kit-opacity-0"
                )}>
                  <div className="kit-px-6 kit-pb-8 kit-pt-2 kit-text-white-70">
                    <div className="kit-border-t kit-border-white-10 kit-pt-6 kit-leading-relaxed">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </Glass>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
