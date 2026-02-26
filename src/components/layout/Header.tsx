'use client'

// 1. React y Next.js core
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

// 2. Librerías externas
import { Menu, X, Phone } from 'lucide-react'

// 4. Tipos
import type { NavLinkItem } from '@/types'

// 5. Constantes y utilidades
import { cn } from '@/lib/utils'
import { NAV_LINKS } from '@/lib/constants'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Umbral de 80px: cubre la altura del Hero visible antes del primer contenido.
  // Por debajo de ese umbral el header es transparente para que el Hero respire;
  // por encima se vuelve blanco para anclar visualmente la navegación.
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMenuOpen(false)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false)

    if (href.startsWith('#')) {
      const element = document.getElementById(href.substring(1))
      if (element) {
        const headerHeight = 80
        const offsetPosition =
          element.getBoundingClientRect().top + window.pageYOffset - headerHeight

        window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
      }
    }
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        'bg-white border-b border-[#EEF2F7]',
        isScrolled ? 'shadow-[0_4px_20px_rgba(13,43,85,0.08)] py-1.5' : 'py-3'
      )}
    >
      <div className="container-custom">
        <div className="flex items-center gap-8">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="transition-transform hover:scale-105">
              <Image
                src="/logo.png"
                alt="Inmigración Activa Legal"
                width={210}
                height={100}
                className="object-contain drop-shadow-sm"
                priority={true}
              />
            </div>
          </Link>

          {/* Nav desktop — pegado al logo, sin flex-1 */}
          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label="Navegación principal"
          >
            {NAV_LINKS.map((link: NavLinkItem) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={cn(
                  'relative text-lg font-semibold tracking-wide whitespace-nowrap transition-colors duration-300',
                  'text-[#0D2B55] hover:text-[#C8963A]',
                  "after:content-[''] after:absolute after:bottom-0 after:left-0",
                  'after:w-0 after:h-0.5 after:bg-[#C8963A]',
                  'hover:after:w-full after:transition-all after:duration-300',
                )}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + hamburguesa — ml-auto lo empuja al extremo derecho */}
          <div className="ml-auto flex items-center gap-3">
            <button
              onClick={() => handleNavClick('#contacto')}
              className="hidden lg:flex bg-[#C8963A] hover:bg-[#b88534] text-white px-7 py-3 rounded-lg text-[15px] font-bold tracking-wide transition-all duration-300 items-center gap-2 hover:scale-105 shadow-lg"
            >
              <Phone size={17} />
              Contáctanos
            </button>

            {/* Hamburguesa — color según estado del scroll */}
            <button
              className="lg:hidden p-2 text-[#0D2B55]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>
        </div>

        {/* Menú Móvil — navy sólido con acento dorado en el borde superior */}
        {isMenuOpen && (
          <div className="lg:hidden mt-3 pb-3">
            <nav
              className="bg-[#0D2B55] rounded-xl overflow-hidden shadow-2xl border-t-[3px] border-[#C8963A]"
              aria-label="Navegación principal móvil"
            >
              <div className="divide-y divide-white/10">
                {NAV_LINKS.map((link: NavLinkItem) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="w-full text-left text-white hover:bg-white/10 px-6 py-4 transition-colors duration-200 text-base font-medium tracking-wide"
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              <div className="p-5">
                <button
                  onClick={() => handleNavClick('#contacto')}
                  className="w-full bg-[#C8963A] hover:bg-[#b88534] text-white px-6 py-4 rounded-lg font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 text-base"
                >
                  <Phone size={18} />
                  Contáctanos
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header