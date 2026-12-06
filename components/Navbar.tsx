'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const NAV_LINKS =
[
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/team', label: 'Team' },
  { href: '/events', label: 'Events' },
  { href: '/newsletter', label: 'Newsletter' },
  { href: '/blog', label: 'Blog' },
]

export default function Navbar()
{
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() =>
  {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() =>
  {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) =>
    {
      if (e.key === 'Escape')
      {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () =>
    {
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <div className="site-topbar">
        <div className="site-topbar-inner">
          <Link href="/" className="site-logo" aria-label="COSMOS Home">
            <Image
              src="/cosmos-logo.png"
              alt="Cosmos"
              width={68}
              height={68}
              priority
            />
          </Link>

          <header className="site-header">
            <nav className="site-nav" aria-label="Primary Navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={pathname === link.href ? 'active' : undefined}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="site-header-actions">
              <Link
                href="/join"
                className={`site-join-btn${pathname === '/join' ? ' active' : ''}`}
              >
                BECOME A MEMBER
              </Link>

              <button
                type="button"
                className="mobile-menu-btn"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </svg>
                )}
              </button>
            </div>
          </header>

          <div className="site-nav-spacer" aria-hidden="true" />
        </div>
      </div>

      {menuOpen && (
        <>
          <div
            className="mobile-drawer-backdrop"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-nav-drawer"
            className="mobile-drawer"
            aria-label="Mobile Navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={pathname === link.href ? 'active' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                <span>{link.label}</span>
                {pathname === link.href && <span aria-hidden="true">✦</span>}
              </Link>
            ))}
            <Link
              href="/join"
              className="drawer-join"
              onClick={() => setMenuOpen(false)}
            >
              BECOME A MEMBER
            </Link>
          </nav>
        </>
      )}
    </>
  )
}
