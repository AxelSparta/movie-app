import { useEffect } from 'react'
import { useLocation } from 'react-router'

export function ScrollRestoration () {
  const location = useLocation()

  useEffect(() => {
    const path = location.pathname + location.search // incluye query string si la hay
    const storedScroll = sessionStorage.getItem(path)

    if (storedScroll) {
      setTimeout(() => {
        window.scrollTo(0, parseInt(storedScroll, 10))
      }, 200)
    }

    const handleScroll = () => {
      sessionStorage.setItem(path, window.scrollY.toString())
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname, location.search])

  return null
}
