'use client'

// 1. React y Next.js core
import Link from 'next/link'

// 2. Librerías externas
import { motion } from 'framer-motion'
import { Phone, CheckCircle, Shield, Clock } from 'lucide-react'

// 5. Constantes y utilidades
import { COMPANY_INFO } from '@/lib/constants'

// ─── Variantes de animación reutilizables ───────────────────────────────────
// Son objetos de configuración que Framer Motion consume declarativamente.
// Equivalen a definir constantes de configuración antes de usarlas en la lógica.
const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } },
}

const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2, ease: 'easeOut' } },
}

const fadeInDown = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

// Contenedor que aplica stagger (delay escalonado) a sus hijos directos
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } },
}

const statItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

// ─── Datos de stats extraídos de COMPANY_INFO ───────────────────────────────
const STATS = [
  { value: '1,200+',                                          label: 'Casos Resueltos'     },
  { value: `${COMPANY_INFO.successRate}%`,                    label: 'Tasa de Éxito'       },
  { value: `${COMPANY_INFO.yearsExperience}+`,                label: 'Años de Experiencia' },
]

// ─── Items de la tarjeta flotante ───────────────────────────────────────────
const CARD_ITEMS = [
  'Evaluación de tu caso sin costo',
  'Respuesta en menos de 24 horas',
  'Abogados especializados en inmigración',
  'Atención 100% en español',
]

// ─── Componente Hero ────────────────────────────────────────────────────────
const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-[85vh] lg:min-h-screen flex items-center overflow-hidden"
    >
      {/* Fondo: gradiente diagonal */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, #0D2B55 0%, #1A56A0 100%)' }}
      />

      {/* Patrón SVG de puntos con opacidad sutil para textura profesional */}
      <div className="absolute inset-0 opacity-[0.05]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      {/* Contenido sobre el fondo */}
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">

          {/* ── Columna izquierda: contenido ── */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-7"
          >
            {/* Badge superior */}
            <motion.div
              variants={fadeInDown}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="inline-flex items-center self-start"
            >
              <span
                className="text-sm font-semibold px-4 py-1.5 rounded-full"
                style={{ backgroundColor: 'rgba(200,150,58,0.2)', color: '#C8963A' }}
              >
                ✦ Más de 1,200 casos resueltos
              </span>
            </motion.div>

            {/* H1 — único en toda la página */}
            <h1 className="font-serif leading-tight">
              <span className="block text-white text-4xl md:text-5xl lg:text-6xl">
                Tu Futuro en
              </span>
              <span
                className="block text-4xl md:text-5xl lg:text-6xl"
                style={{ color: '#C8963A' }}
              >
                Estados Unidos
              </span>
              <span className="block text-white text-4xl md:text-5xl lg:text-6xl">
                Comienza Aquí
              </span>
            </h1>

            {/* Subtítulo */}
            <p className="text-white/80 text-lg md:text-xl max-w-lg leading-relaxed">
              {COMPANY_INFO.tagline}
            </p>

            {/* Stats con stagger */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-4"
            >
              {STATS.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={statItem}
                  role="img"
                  aria-label={`${stat.value} ${stat.label}`}
                  className="flex flex-col"
                >
                  <span
                    className="text-2xl md:text-3xl font-bold"
                    style={{ color: '#C8963A' }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-white/70 text-xs md:text-sm leading-tight mt-0.5">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Botones CTA */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="#contacto"
                aria-label="Solicitar consulta gratuita"
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-bold text-white text-base transition-all duration-300 hover:scale-105 shadow-lg"
                style={{ backgroundColor: '#C8963A' }}
              >
                <Phone size={18} />
                Consulta Gratuita
              </Link>

              <Link
                href="#servicios"
                aria-label="Ver nuestros servicios de inmigración"
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-bold text-white text-base border border-white/50 transition-all duration-300 hover:bg-white/10"
              >
                Ver Servicios
              </Link>
            </div>

            {/* Indicador de confianza */}
            <p className="text-white/60 text-sm">
              🔒 Consulta confidencial · Sin compromiso · En español
            </p>
          </motion.div>

          {/* ── Columna derecha: tarjeta flotante ── */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Badge: Caso Aprobado */}
            <div
              className="absolute -top-3 -left-4 z-20 hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-sm font-semibold shadow-lg"
              style={{ backgroundColor: '#16A34A' }}
            >
              <CheckCircle size={14} />
              Caso Aprobado
            </div>

            {/* Badge: 97% Éxito */}
            <div
              className="absolute -bottom-3 -right-4 z-20 hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-sm font-semibold shadow-lg"
              style={{ backgroundColor: '#C8963A' }}
            >
              🏆 {COMPANY_INFO.successRate}% Éxito
            </div>

            {/* Tarjeta principal */}
            <div className="w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden bg-white">

              {/* Header de la tarjeta */}
              <div
                className="px-6 py-5 text-white"
                style={{ backgroundColor: '#0D2B55' }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Shield size={18} style={{ color: '#C8963A' }} />
                  <span className="font-bold text-lg">Solicita tu Consulta</span>
                </div>
                <p className="text-white/70 text-sm">Gratuita y sin compromiso</p>
              </div>

              {/* Cuerpo de la tarjeta */}
              <div className="px-6 py-5 flex flex-col gap-3.5">
                {CARD_ITEMS.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle
                      size={18}
                      className="mt-0.5 flex-shrink-0"
                      style={{ color: '#C8963A' }}
                    />
                    <span className="text-gray-700 text-sm leading-snug">{item}</span>
                  </div>
                ))}

                {/* Indicador de tiempo de respuesta */}
                <div
                  className="flex items-center gap-2 mt-1 px-3 py-2 rounded-lg text-sm"
                  style={{ backgroundColor: 'rgba(200,150,58,0.1)', color: '#C8963A' }}
                >
                  <Clock size={15} />
                  <span className="font-medium">Respuesta garantizada en 24h</span>
                </div>
              </div>

              {/* Botón CTA dentro de la tarjeta */}
              <div className="px-6 pb-5 flex flex-col gap-3">
                <Link
                  href="#contacto"
                  aria-label="Comenzar proceso de consulta"
                  className="w-full flex items-center justify-center py-3.5 rounded-lg text-white font-bold text-base transition-all duration-300 hover:opacity-90"
                  style={{ backgroundColor: '#C8963A' }}
                >
                  Comenzar Ahora →
                </Link>

                {/* Social proof */}
                <p className="text-center text-gray-500 text-xs">
                  ⭐⭐⭐⭐⭐ +500 familias nos recomiendan
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default Hero
