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
        // Fondo base y cambios al hacer scroll
        isScrolled
          ? 'bg-primary-600/95 backdrop-blur-md shadow-lg border-b border-primary-700'
          : 'bg-primary-500',
        // Ajuste de padding según scroll
        isScrolled ? 'py-2' : 'py-4'
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo - Izquierda */}
          <Link href="/" className="flex items-center">
            <div className="bg-white rounded-xl px-3 py-2 transition-transform hover:scale-105">
              <Image
                src="/logo.png"
                alt="Inmigración Activa Legal"
                width={140}
                height={50}
                className="object-contain"
                priority={true}
              />
            </div>
          </Link>

          {/* Navegación Desktop - Centro */}
          <nav
            className="hidden lg:flex items-center space-x-8"
            aria-label="Navegación principal"
          >
            {NAV_LINKS.map((link: NavLinkItem) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-white hover:text-secondary-400 transition-colors duration-300 font-medium"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Botón CTA Desktop - Derecha */}
          <div className="hidden lg:block">
            <button
              onClick={() => handleNavClick('#contacto')}
              className="bg-secondary-500 hover:bg-secondary-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 hover:scale-105"
            >
              <Phone size={18} />
              Consulta Gratuita
            </button>
          </div>

          {/* Botón Hamburguesa Mobile/Tablet - Derecha */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Menú Móvil Desplegable */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4">
            <nav
              className="bg-primary-600 rounded-lg overflow-hidden shadow-xl"
              aria-label="Navegación principal móvil"
            >
              {/* Links de navegación móvil */}
              <div className="divide-y divide-primary-700">
                {NAV_LINKS.map((link: NavLinkItem, index: number) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="w-full text-left text-white hover:bg-primary-700 px-6 py-4 transition-colors duration-200 font-medium"
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              {/* Botón CTA móvil - Full width al final */}
              <div className="p-6 pt-4">
                <button
                  onClick={() => handleNavClick('#contacto')}
                  className="w-full bg-secondary-500 hover:bg-secondary-600 text-white px-6 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Phone size={18} />
                  Consulta Gratuita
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