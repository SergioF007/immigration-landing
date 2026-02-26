'use client'

// 1. React y Next.js core
import { useRef, useState, useCallback } from 'react'
import Link from 'next/link'

// 2. Librerías externas
import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle, Heart, ChevronLeft, ChevronRight } from 'lucide-react'

// 3. Componentes internos
import TestimonialCard from '@/components/common/TestimonialCard'

// 5. Constantes y utilidades
import { TESTIMONIALS_DATA, CONTACT_INFO } from '@/lib/constants'
import { cn } from '@/lib/utils'

// ─── Variantes de animación ───────────────────────────────────────────────────
const headerVariants = {
  hidden:  { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const fadeInUpVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut', delay: 0.2 } },
}

// ─── Constantes del scroll ────────────────────────────────────────────────────
const CARD_WIDTH_PX  = 360 // debe coincidir con w-[360px] de cada card
const CARD_GAP_PX    = 20  // gap-5 = 20px

// ─── Componente ──────────────────────────────────────────────────────────────
const Testimonials = () => {
  const scrollRef               = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, '')}`
  const totalCards   = TESTIMONIALS_DATA.length

  // Avanza o retrocede el scroll en exactamente una card (snap suave)
  const scroll = useCallback((direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    const step = CARD_WIDTH_PX + CARD_GAP_PX
    scrollRef.current.scrollBy({ left: direction === 'left' ? -step : step, behavior: 'smooth' })
  }, [])

  // Salta directamente a una card por índice (usado por los dots)
  const scrollToIndex = useCallback((index: number) => {
    if (!scrollRef.current) return
    const step = CARD_WIDTH_PX + CARD_GAP_PX
    scrollRef.current.scrollTo({ left: index * step, behavior: 'smooth' })
  }, [])

  // Actualiza el dot activo al hacer scroll (manual o por click en flecha)
  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return
    const step  = CARD_WIDTH_PX + CARD_GAP_PX
    const index = Math.round(scrollRef.current.scrollLeft / step)
    setActiveIndex(Math.min(index, totalCards - 1))
  }, [totalCards])

  return (
    <section id="testimonios" className="section-padding relative overflow-hidden bg-[#F8FAFC]">

      {/* Blur spots — consistencia visual con Hero */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 h-[500px] w-[500px] rounded-full bg-[#0D2B55]/5 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-[350px] w-[350px] rounded-full bg-[#C8963A]/5 blur-3xl" />

      <div className="container-custom relative z-10">

        {/* ── Header ────────────────────────────────────────────────────── */}
        <motion.div
          className="text-center mb-10"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <div className="inline-flex items-center gap-2 border border-[#0D2B55]/20 bg-[#0D2B55]/5 px-4 py-2 rounded-full mb-5">
            <Heart className="w-3.5 h-3.5 text-[#0D2B55]" />
            <span className="text-[#0D2B55] text-sm font-semibold tracking-wider uppercase">
              Voces de nuestras familias
            </span>
          </div>

          <h2 className="font-sans text-3xl font-black leading-tight text-[#0F1C2E] lg:text-4xl">
            Cada historia es única.{' '}
            <span style={{ color: '#0D2B55' }}>Cada familia, nuestra prioridad.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-center text-lg text-[#4A5568]">
            El proceso migratorio puede ser largo e incierto. Por eso nos dedicamos
            a caminar contigo en cada etapa, desde la primera consulta hasta el resultado final.
          </p>
        </motion.div>

        {/* ── Controles del carrusel ────────────────────────────────────── */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-[#4A5568] hidden sm:block">
            {activeIndex + 1} de {totalCards} testimonios
          </p>
          <div className="flex gap-2 ml-auto">
            <button
              onClick={() => scroll('left')}
              disabled={activeIndex === 0}
              aria-label="Testimonio anterior"
              className={cn(
                'w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200',
                activeIndex === 0
                  ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                  : 'border-[#0D2B55]/20 text-[#0D2B55] hover:bg-[#0D2B55]/5'
              )}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={activeIndex === totalCards - 1}
              aria-label="Testimonio siguiente"
              className={cn(
                'w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200',
                activeIndex === totalCards - 1
                  ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                  : 'border-[#0D2B55]/20 text-[#0D2B55] hover:bg-[#0D2B55]/5'
              )}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ── Scroll horizontal ─────────────────────────────────────────── */}
        {/*
          - overflow-x-auto + snap-x snap-mandatory: scroll nativo con snap
          - scrollbar-hide: oculta el scrollbar sin perder la funcionalidad
          - -mx y px compensan el padding del container para que las cards
            lleguen al borde de la pantalla en móvil (efecto "peek" del siguiente)
        */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-4 px-4 lg:mx-0 lg:px-0"
        >
          {TESTIMONIALS_DATA.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              // w-[85vw] en móvil muestra el "borde" de la siguiente card como hint de scroll
              className="snap-start flex-shrink-0 w-[85vw] sm:w-[360px]"
            >
              <TestimonialCard testimonial={testimonial} index={index} />
            </motion.div>
          ))}
        </div>

        {/* ── Dots indicadores ──────────────────────────────────────────── */}
        <div className="flex justify-center gap-2 mt-5" role="tablist" aria-label="Navegar testimonios">
          {TESTIMONIALS_DATA.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={activeIndex === i}
              aria-label={`Ir al testimonio ${i + 1}`}
              onClick={() => scrollToIndex(i)}
              className={cn(
                'h-2 rounded-full transition-all duration-300',
                activeIndex === i
                  ? 'w-6 bg-[#0D2B55]'
                  : 'w-2 bg-[#0D2B55]/20 hover:bg-[#0D2B55]/40'
              )}
            />
          ))}
        </div>

        {/* ── CTA final ─────────────────────────────────────────────────── */}
        <motion.div
          className="mt-14 text-center"
          variants={fadeInUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 rounded-full bg-[#0D2B55]/[0.08] flex items-center justify-center">
              <Heart className="w-7 h-7 text-[#0D2B55]" />
            </div>
          </div>

          <p className="text-2xl font-black text-[#0F1C2E]">
            Tu historia también merece un acompañamiento así.
          </p>
          <p className="text-[#4A5568] mt-3 max-w-md mx-auto">
            Cuéntanos tu situación en una llamada gratuita y sin compromiso.
            Estamos aquí para orientarte, no para presionarte.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <Link
              href="#contacto"
              aria-label="Solicitar consulta gratuita"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D2B55] px-8 py-4 text-base font-bold text-white shadow-lg shadow-[#0D2B55]/25 transition-all duration-300 hover:scale-105 hover:bg-[#0D2B55]/90 sm:w-auto"
            >
              Consulta Gratuita
              <ArrowRight size={18} />
            </Link>
            <Link
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-[#20BD5C] sm:w-auto"
            >
              <MessageCircle size={18} />
              WhatsApp Directo
            </Link>
          </div>

          <p className="mt-4 text-xs text-[#4A5568]">
            🔒 Sin compromiso · Consulta confidencial · En español
          </p>
        </motion.div>

      </div>
    </section>
  )
}

export default Testimonials
