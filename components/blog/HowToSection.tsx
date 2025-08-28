'use client'
import { motion } from 'framer-motion'
import { CheckCircleIcon, PlayIcon } from '@heroicons/react/24/outline'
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
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="my-16"
    >
      {/* HowTo Schema for AEO */}
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ 
          __html: JSON.stringify(jsonLdForHowTo(steps, title, description)) 
        }} 
      />
      
      <div className="bg-gradient-to-br from-emerald-50 via-green-50/50 to-teal-50/30 dark:from-gray-900/80 dark:via-emerald-900/20 dark:to-teal-900/10 rounded-2xl p-8 shadow-xl border border-emerald-200/60 dark:border-gray-700/60 backdrop-blur-sm">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl mb-4 shadow-lg">
            <PlayIcon className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 via-emerald-800 to-teal-800 dark:from-white dark:via-emerald-200 dark:to-teal-200 bg-clip-text text-transparent mb-4">
            {title}
          </h2>
          {description && (
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto text-lg mb-4">
              {description}
            </p>
          )}
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 mx-auto rounded-full shadow-sm"></div>
        </div>
        
        <div className="space-y-8">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start gap-6 group"
            >
              {/* Enhanced step number with better styling */}
              <div className="flex-shrink-0 relative">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-xl flex items-center justify-center font-bold text-lg shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110">
                  {index + 1}
                </div>
                {/* Enhanced connecting line */}
                {index < steps.length - 1 && (
                  <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-1 h-8 bg-gradient-to-b from-emerald-300 via-green-300 to-transparent"></div>
                )}
              </div>
              
              {/* Enhanced step content */}
              <div className="flex-1 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200/60 dark:border-gray-700/60 group-hover:border-emerald-300/60 dark:group-hover:border-emerald-600/60">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {step.name}
                  </h3>
                  <CheckCircleIcon className="w-5 h-5 text-emerald-500 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110" />
                </div>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base">
                  {step.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Enhanced progress indicator */}
        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/40 dark:to-teal-900/40 text-emerald-800 dark:text-emerald-300 rounded-full text-sm font-semibold shadow-lg border border-emerald-200/60 dark:border-emerald-700/60">
            <CheckCircleIcon className="w-4 h-4" />
            <span>{steps.length} Steps to Success</span>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
