import { useEffect, useState } from 'react'
import { NavbarLogo } from './NavbarLogo'
import { NavbarLinks } from './NavbarLinks'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors ${
        isScrolled
          ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <NavbarLogo name="Your Name" />
          <NavbarLinks />
        </div>
      </div>
    </header>
  )
}
