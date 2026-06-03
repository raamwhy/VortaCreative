import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { brand, navLinks } from '../data/siteData'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18)

    handleScroll()
    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const shellClass = scrolled
    ? 'bg-brand-navy/[0.82] text-ink shadow-soft backdrop-blur-xl'
    : 'bg-transparent text-white'

  const ctaClass = scrolled
    ? 'bg-gradient-to-r from-primary to-accent-cyan text-white shadow-glow hover:shadow-cyan'
    : 'bg-gradient-to-r from-primary to-accent-cyan text-white shadow-glow hover:shadow-cyan'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${shellClass}`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#beranda" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center">
            <img
              src={brand.logo}
              alt={`${brand.name} logo`}
              className="h-full w-full object-contain"
            />
          </span>
          <span className="text-xl font-bold tracking-normal">
            Vorta<span className="text-accent-cyan">Creative</span>
          </span>
        </a>

        <div className="hidden items-center gap-9 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-1 text-sm font-bold text-white/[0.85] transition hover:text-accent-cyan"
            >
              {item.label}
              {item.dropdown && <ChevronDown className="h-3.5 w-3.5" />}
            </a>
          ))}
        </div>

        <a
          href={brand.whatsappLink}
          className={`hidden rounded-full px-6 py-2.5 text-sm font-bold transition lg:inline-flex ${ctaClass}`}
          target="_blank"
          rel="noreferrer"
        >
          Diskusi Proyek
        </a>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-current lg:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="bg-footer-ink px-5 py-5 text-white shadow-soft lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between text-sm font-bold"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                  {item.dropdown && <ChevronDown className="h-3.5 w-3.5" />}
                </a>
              ))}
              <a
                href={brand.whatsappLink}
                className="mt-2 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-accent-cyan px-5 py-3 text-sm font-bold text-white"
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsOpen(false)}
              >
                Diskusi Proyek
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
