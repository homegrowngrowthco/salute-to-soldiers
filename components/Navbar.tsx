'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/events', label: 'Events' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/sponsors', label: 'Sponsors' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-white shadow-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            {/* TODO: Replace this div with <Image src="/logo.png" alt="Salute to Soldiers Foundation" width={48} height={48} /> once logo is added */}
            <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">S2S</span>
            </div>
            <span
              className={`font-bold text-lg leading-tight hidden sm:block transition-colors duration-300 ${
                scrolled || menuOpen ? 'text-navy' : 'text-white'
              }`}
            >
              Salute to Soldiers
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition-colors duration-200 relative group ${
                  scrolled
                    ? 'text-gray-700 hover:text-navy'
                    : 'text-white hover:text-white/80'
                } ${pathname === link.href ? 'text-navy' : ''}`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-navy transition-all duration-200 ${
                    pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
            <Link
              href="/donate"
              className="bg-red text-white px-5 py-2.5 rounded-md font-semibold text-sm hover:bg-red-dark transition-colors duration-200"
            >
              Donate
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className={`lg:hidden p-2 rounded-md transition-colors duration-200 ${
              scrolled || menuOpen ? 'text-navy' : 'text-white'
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile drawer */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? 'max-h-screen pb-4' : 'max-h-0'
          }`}
        >
          <div className="flex flex-col gap-1 pt-2 border-t border-gray-100">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-3 text-sm font-semibold rounded-md transition-colors duration-200 ${
                  pathname === link.href
                    ? 'text-navy bg-navy/5'
                    : 'text-gray-700 hover:text-navy hover:bg-navy/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/donate"
              className="mt-2 mx-4 bg-red text-white px-5 py-3 rounded-md font-semibold text-sm text-center hover:bg-red-dark transition-colors duration-200"
            >
              Donate Now
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
