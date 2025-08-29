import React from 'react'

type CalloutType = 'info' | 'success' | 'warn' | 'tip' | 'error'

interface CalloutProps {
  type?: CalloutType
  title?: string
  children?: React.ReactNode
}

const toneMap: Record<CalloutType, string> = {
  info: 'border-sky-500/30 bg-sky-500/10 text-sky-900 dark:text-sky-200',
  success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200',
  warn: 'border-amber-500/30 bg-amber-500/10 text-amber-900 dark:text-amber-200',
  tip: 'border-violet-500/30 bg-violet-500/10 text-violet-900 dark:text-violet-200',
  error: 'border-rose-500/30 bg-rose-500/10 text-rose-900 dark:text-rose-200',
}

export default function Callout({ type = 'info', title, children }: CalloutProps) {
  const tone = toneMap[type]
  return (
    <div className={`my-6 rounded-xl border px-4 py-3 ${tone}`}>
      {title && (
        <div className="mb-1 text-sm font-semibold opacity-90">
          {title}
        </div>
      )}
      <div className="text-sm leading-relaxed">
        {children}
      </div>
    </div>
  )
}
