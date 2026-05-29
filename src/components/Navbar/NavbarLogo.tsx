interface NavbarLogoProps {
  name?: string
}

export function NavbarLogo({ name = 'Your Name' }: NavbarLogoProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  if (!name) return null

  return (
    <a
      href="#hero"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className="text-lg font-semibold text-slate-900 dark:text-white hover:text-slate-600 dark:hover:text-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-600 rounded"
      tabIndex={0}
    >
      {name}
    </a>
  )
}
