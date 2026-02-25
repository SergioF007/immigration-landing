'use client'

// 1. React y Next.js core
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

// 2. Librerías externas
import { Menu, X, Phone } from 'lucide-react'

// 3. Componentes internos
// (ninguno por ahora)

// 4. Tipos
import type { NavLinkItem } from '@/types'

// 5. Constantes y utilidades
import { cn } from '@/lib/utils'
import { NAV_LINKS } from '@/lib/constants'

const Header = () => {
  // Estados para controlar el menú móvil y el scroll
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Efecto para detectar scroll y cambiar apariencia del header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)

    // Cleanup: remover el listener cuando el componente se desmonte
    // (similar al defer en Go - asegura que no queden listeners huérfanos)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Efecto para cerrar menú móvil cuando se redimensiona a desktop
  // (evita que el menú quede abierto en pantallas grandes)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Función para manejar clicks en navegación
  // Encapsula la lógica de cerrar menú + smooth scroll
  const handleNavClick = (href: string) => {
    setIsMenuOpen(false) // Cerrar menú móvil

    // Smooth scroll al elemento con el id especificado
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-[#1A4480]/97 backdrop-blur-md shadow-xl border-b border-white/10'
          : 'bg-[#1A4480]',
        isScrolled ? 'py-2' : 'py-4'
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between gap-6">

          {/* Logo pegado al borde izquierdo del container */}
          <Link href="/" className="flex-shrink-0">
            <div className="transition-transform hover:scale-105">
              <Image
                src="/logo.png"
                alt="Inmigración Activa Legal"
                width={250}
                height={100}
                className="object-contain drop-shadow-lg"
                priority={true}
              />
            </div>
          </Link>

          {/* Nav centrado con flex-1 */}
          <nav
            className="hidden lg:flex flex-1 items-center justify-center gap-7"
            aria-label="Navegación principal"
          >
            {NAV_LINKS.map((link: NavLinkItem) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-white/90 hover:text-[#C8963A] transition-colors duration-300 text-[18px] font-bold tracking-wide whitespace-nowrap"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Columna 3: CTA + hamburguesa pegados a la derecha */}
          <div className="flex items-center justify-end gap-3">
            <button
              onClick={() => handleNavClick('#contacto')}
              className="hidden lg:flex bg-[#C8963A] hover:bg-[#b88534] text-white px-7 py-3 rounded-lg text-[15px] font-bold tracking-wide transition-all duration-300 items-center gap-2 hover:scale-105 shadow-lg"
            >
              <Phone size={17} />
              Contáctanos
            </button>

            {/* Hamburguesa Mobile/Tablet */}
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>
        </div>

        {/* Menú Móvil Desplegable */}
        {isMenuOpen && (
          <div className="lg:hidden mt-3 pb-3">
            <nav
              className="bg-[#0a2346] rounded-xl overflow-hidden shadow-2xl border border-white/10"
              aria-label="Navegación principal móvil"
            >
              <div className="divide-y divide-white/10">
                {NAV_LINKS.map((link: NavLinkItem) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="w-full text-left text-white hover:bg-white/10 px-6 py-4 transition-colors duration-200 text-base font-bold tracking-wide"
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