'use client'

import { useEffect, useState } from 'react'

interface KitPageWrapperProps {
  children: React.ReactNode
}

export default function KitPageWrapper({ children }: KitPageWrapperProps) {
  const [isClient, setIsClient] = useState(false)

  // Handle client-side rendering and hide header/footer
  useEffect(() => {
    setIsClient(true)
    
    // Hide header and footer after component mounts
    const timer = setTimeout(() => {
      const header = document.querySelector('header')
      const footer = document.querySelector('footer')
      
      if (header) header.style.display = 'none'
      if (footer) footer.style.display = 'none'
    }, 0)
    
    return () => {
      clearTimeout(timer)
      const header = document.querySelector('header')
      const footer = document.querySelector('footer')
      
      if (header) header.style.display = ''
      if (footer) footer.style.display = ''
    }
  }, [])

  return (
    <>
      {/* Debug indicator - you should see this if the page is updated */}
      {isClient && (
        <div className="fixed top-4 left-4 z-50 bg-green-500 text-white px-3 py-1 rounded text-sm font-bold">
          ✅ OpenAI Script Active
        </div>
      )}
      {children}
    </>
  )
}
