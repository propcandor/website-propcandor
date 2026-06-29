'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import Link from 'next/link'

const navLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#properties', label: 'Properties' },
  { href: '#whyus', label: 'Why Us' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [menuOpen, setMenuOpen] = useState(false)

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 60)
    const sections = document.querySelectorAll<HTMLElement>('section[id]')
    let current = 'hero'
    sections.forEach((s) => {
      if (window.scrollY >= s.offsetTop - 100) current = s.id
    })
    setActiveSection(current)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        <div className="nav-container">
          <a href="#hero" className="nav-logo" onClick={(e) => scrollTo(e, '#hero')}>
            <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 4L4 16V32H14V22H22V32H32V16L18 4Z" fill="url(#houseGrad)" stroke="rgba(56,189,248,0.6)" strokeWidth="0.5" />
              <circle cx="18" cy="17" r="3" fill="rgba(56,189,248,0.8)" />
              <defs>
                <linearGradient id="houseGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0ea5e9" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>
            </svg>
            <span className="nav-logo-text">PROP CANDOR</span>
          </a>

          <ul className="nav-links" id="nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={activeSection === link.href.replace('#', '') ? 'active' : ''}
                  onClick={(e) => scrollTo(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a href="#contact" className="btn btn-primary nav-cta" onClick={(e) => scrollTo(e, '#contact')}>
            Get Started
          </a>

          <button
            id="hamburger"
            className={menuOpen ? 'open' : ''}
            aria-label="Menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        id="mobile-overlay"
        className={menuOpen ? 'show' : ''}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile menu */}
      <div id="mobile-menu" className={menuOpen ? 'open' : ''}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={(e) => scrollTo(e, link.href)}>
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn btn-primary"
          style={{ marginTop: '12px', justifyContent: 'center' }}
          onClick={(e) => scrollTo(e, '#contact')}
        >
          Get Started
        </a>
      </div>
    </>
  )
}
