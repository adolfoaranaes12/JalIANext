'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface ParallaxHeaderProps {
  cover?: string
  title: string
  description?: string
  date: string
}

export default function ParallaxHeader({ cover, title, description, date }: ParallaxHeaderProps) {
  if (!cover) {
    return (
      <div className="pt-10">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">{title}</h1>
        {description ? <p className="opacity-70 mt-2">{description}</p> : null}
        <p className="text-xs opacity-60 mt-2">{new Date(date).toLocaleDateString()}</p>
      </div>
    )
  }

  return (
    <motion.section className="relative h-[42vh] min-h-[280px] w-full overflow-hidden rounded-2xl mb-6">
      <Image src={cover} alt={title} fill priority className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/0" />
      <div className="absolute bottom-4 left-4 right-4 text-white drop-shadow">
        <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
        {description ? <p className="opacity-90 mt-1 max-w-2xl">{description}</p> : null}
        <p className="text-xs opacity-75 mt-2">{new Date(date).toLocaleDateString()}</p>
      </div>
    </motion.section>
  )
}
