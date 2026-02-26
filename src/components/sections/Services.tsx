'use client'

// 1. React y Next.js core
import Link from 'next/link'

// 2. Librerías externas
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

// 3. Componentes internos
import ServiceCard from '@/components/common/ServiceCard'

// 5. Constantes y utilidades
import { SERVICES_DATA } from '@/lib/constants'

// ─── Variantes de animación ───────────────────────────────────────────────────
// containerVariants orquesta el stagger de sus hijos directos.
// Es el equivalente a un fan-out pipeline: el padre define el ritmo y cada hijo
// lo hereda sin necesidad de configurar delay individualmente.
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94], // easeOutQuart — desaceleración elegante
    },
  },
}

const headerVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

// ─── Componente ──────────────────────────────────────────────────────────────
const Services = () => {
  return (
    <section id="servicios" className="bg-[#F8FAFC] pt-14 pb-20 md:pt-16 md:pb-24">
      <div className="container-custom">

        {/* ── Header de sección ─────────────────────────────────────────── */}
        <motion.div
          className="text-center mb-14"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* Eyebrow pill */}
          <div className="inline-flex items-center border border-[#0D2B55]/20 bg-[#0D2B55]/5 px-4 py-2 rounded-full mb-5">
            <span className="text-[#0D2B55] text-sm font-semibold tracking-wider uppercase">
              Nuestros Servicios
            </span>
          </div>

          {/* H2 */}
          <h2 className="font-sans text-3xl font-black leading-tight text-[#0F1C2E] lg:text-4xl">
            Todo lo que necesitas para tu{' '}
            <span style={{ color: '#0D2B55' }}>proceso migratorio</span>
          </h2>

          {/* Subtítulo */}
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-[#4A5568]">
            Ofrecemos asesoría integral en todas las áreas del derecho migratorio
            americano, con atención personalizada para cada caso.
          </p>
        </motion.div>

        {/* ── Grid de cards con stagger ─────────────────────────────────── */}
        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {SERVICES_DATA.map((service, index) => (
            <motion.div key={service.id} variants={itemVariants}>
              <ServiceCard service={service} index={index} />
            </motion.div>
          ))}
        </motion.div>

        {/* ── Banner CTA ────────────────────────────────────────────────── */}
        <motion.div
          className="relative mt-16 overflow-hidden rounded-3xl bg-gradient-to-r from-[#0D2B55] to-[#1A56A0] p-10 lg:p-14"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          {/* Círculo decorativo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-72 w-72 -translate-y-1/2 translate-x-1/2 rounded-full bg-white/5"
          />

          <div className="relative z-10 flex flex-col items-center justify-between gap-8 lg:flex-row">

            {/* Columna izquierda: copy */}
            <div className="flex-1">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/70">
                ¿No sabes por dónde empezar?
              </p>
              <h3 className="font-sans text-2xl font-bold leading-snug text-white lg:text-3xl">
                Cuéntanos tu caso y te orientamos sin costo
              </h3>
              <p className="mt-2 text-sm text-white/70">
                Nuestros especialistas analizan tu situación y te indican el
                mejor camino a seguir.
              </p>
            </div>

            {/* Columna derecha: CTA */}
            <div className="flex flex-shrink-0 flex-col items-center gap-2">
              <Link
                href="#contacto"
                aria-label="Solicitar consulta gratuita con nuestros especialistas"
                className="flex items-center gap-2 rounded-xl bg-[#C8963A] px-10 py-4 text-base font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-[#C8963A]/90"
              >
                Consulta Gratuita
                <ArrowRight size={18} />
              </Link>
              <p className="text-center text-xs text-white/60">
                Sin compromiso · Respuesta en 24h
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default Services
