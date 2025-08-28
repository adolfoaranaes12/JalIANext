'use client'
import { useMDXComponent } from 'next-contentlayer/hooks'
import { mdxComponents } from './MDXComponents'

export default function MDXRenderer({ code }: { code: string }) {
  const Component = useMDXComponent(code)
  return <Component components={mdxComponents} />
}
