'use client'
import { jsonLdForHowTo } from '@/lib/seo/jsonld'

interface HowToStep {
  name: string
  text: string
}

interface HowToSectionProps {
  steps: HowToStep[]
  title: string
  description?: string
}

export default function HowToSection({ steps, title, description }: HowToSectionProps) {
  return (
    <section className="my-12">
      {/* HowTo Schema for AEO */}
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ 
          __html: JSON.stringify(jsonLdForHowTo(steps, title, description)) 
        }} 
      />
      
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 md:p-8 border border-blue-200 dark:border-blue-800">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
          {title}
        </h2>
        
        {description && (
          <p className="text-neutral-600 dark:text-neutral-300 mb-6">
            {description}
          </p>
        )}
        
        <div className="space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold text-sm">
                {index + 1}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">
                  {step.name}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
