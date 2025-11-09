import { useEffect, useState } from 'react'
import { ArrowUpIcon } from '../icons/ArrowUp'

export function ScrollToTopButton () {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Mostrar el botón cuando se baja 300px
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  if (!isVisible) return null

  return (
    <button
      onClick={scrollToTop}
      className='fixed bottom-25 right-6 px-3 py-4 rounded-xl text-5xl bg-gray-200 hover:bg-gray-300 dark:bg-slate-800 dark:text-white shadow-lg dark:hover:bg-slate-900 transition-all hover:scale-110 cursor-pointer'
    >
      <ArrowUpIcon />
    </button>
  )
}
