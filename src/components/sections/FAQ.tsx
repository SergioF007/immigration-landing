'use client'

// 1. React y Next.js core
import { useState } from 'react'
import Link from 'next/link'

// 2. Librerías externas
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, MessageCircle, Phone, Mail, Check } from 'lucide-react'

// 4. Tipos
import type { FAQ } from '@/types'

// 5. Constantes y utilidades
import { FAQ_DATA, CONTACT_INFO } from '@/lib/constants'
import { cn } from '@/lib/utils'

// ─── Variantes de animación ───────────────────────────────────────────────────
const headerVariants = {
  hidden:  { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const listContainerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

const listItemVariants = {
  hidden:  { opacity: 0, x: -15 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

const contactVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut', delay: 0.3 } },
}

// ─── Subcomponente: item individual del acordeón ──────────────────────────────
// Encapsulado aquí porque es lógica exclusiva de esta sección (SRP localizado).
interface AccordionItemProps {
  faq: FAQ
  index: number
  isOpen: boolean
  onToggle: () => void
}

const AccordionItem = ({ faq, isOpen, onToggle }: AccordionItemProps) => (
  <div
    className={cn(
      'overflow-hidden rounded-2xl border transition-all duration-300',
      isOpen
        ? 'border-[#C8963A]/40 bg-white/[0.12]'
        : 'border-white/10 bg-white/[0.08] hover:border-[#C8963A]/30'
    )}
  >
    {/* Trigger — botón de la pregunta */}
    <button
      className="flex w-full cursor-pointer items-center justify-between p-6 text-left"
      onClick={onToggle}
      aria-expanded={isOpen}
    >
      <span
        className={cn(
          'pr-4 text-base font-semibold transition-colors duration-300',
          isOpen ? 'text-[#C8963A]' : 'text-white'
        )}
      >
        {faq.question}
      </span>

      {/* Ícono que rota al abrir — el transform está en el contenedor Y en el ícono */}
      <span
        className={cn(
          'flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-all duration-300',
          isOpen ? 'bg-[#C8963A]' : 'bg-white/10'
        )}
      >
        <ChevronDown
          className={cn(
            'h-4 w-4 text-white transition-transform duration-300',
            isOpen && 'rotate-180'
          )}
        />
      </span>
    </button>

    {/*
      Panel de respuesta animado con AnimatePresence.

      AnimatePresence es el "ciclo de vida de salida" de Framer Motion.
      Análogo a un defer() en Go: cuando el componente se desmonta (isOpen === false),
      AnimatePresence intercepta la eliminación del DOM, ejecuta la animación exit
      { height: 0, opacity: 0 } y solo entonces remueve el elemento.
      Sin AnimatePresence, React elimina el DOM inmediatamente al cambiar la condición
      y la animación de salida nunca se ejecuta.
    */}
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          style={{ overflow: 'hidden' }}
        >
          <div className="px-6 pb-6">
            <div className="mb-4 h-px w-full bg-white/10" />
            <p className="text-sm leading-relaxed text-white/70">{faq.answer}</p>
            <div className="mt-4 flex items-center gap-2">
              <div className="h-1 w-1 rounded-full bg-[#C8963A]" />
              <span className="text-xs font-medium text-[#C8963A]">
                ¿Necesitas más info? Contáctanos directamente
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
)

// ─── Datos del bloque de contacto ─────────────────────────────────────────────
const CONTACT_ITEMS = [
  'Respuesta en menos de 24 horas',
  'Consulta por WhatsApp, email o teléfono',
  'Atención personalizada en español',
]

// ─── Componente principal ─────────────────────────────────────────────────────
const FAQSection = () => {
  // Primer item abierto por defecto: reduce la fricción inicial mostrando
  // de inmediato que el acordeón tiene contenido y es interactivo.
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, '')}`

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="section-padding bg-[#0D2B55]">
      <div className="container-custom">

        {/* ── PARTE 1: Header ───────────────────────────────────────────── */}
        <motion.div
          className="text-center mb-12"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          <div className="inline-flex items-center border border-[#C8963A]/40 bg-[#C8963A]/10 px-4 py-2 rounded-full mb-5">
            <span className="text-[#C8963A] text-sm font-semibold tracking-wider uppercase">
              Preguntas Frecuentes
            </span>
          </div>

          <h2 className="font-sans text-2xl font-black leading-tight text-white sm:text-3xl lg:text-4xl">
            Resolvemos tus dudas{' '}
            <span style={{ color: '#C8963A' }}>antes de empezar</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-center text-lg text-white/70">
            Sabemos que el proceso migratorio genera muchas preguntas.
            Aquí respondemos las más comunes.
          </p>
        </motion.div>

        {/* ── Grid: acordeón + contacto en el mismo espacio vertical ───── */}
        <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-start">

          {/* Columna izquierda: acordeón */}
          <motion.div
            className="flex flex-col gap-3"
            variants={listContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            {FAQ_DATA.map((faq: FAQ, index: number) => (
              <motion.div key={faq.id} variants={listItemVariants}>
                <AccordionItem
                  faq={faq}
                  index={index}
                  isOpen={openIndex === index}
                  onToggle={() => handleToggle(index)}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Columna derecha: bloque de contacto — sticky para mantenerse
              visible mientras el usuario recorre las preguntas */}
          <motion.div
            className="rounded-3xl border border-white/10 bg-white/[0.08] p-7 lg:sticky lg:top-28"
            variants={contactVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            <MessageCircle className="mb-4 h-10 w-10 text-[#C8963A]" />
            <h3 className="font-sans text-lg font-black text-white">
              ¿No encontraste tu respuesta?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Nuestros especialistas responden todas tus preguntas
              de forma personalizada, sin costo y sin compromiso.
            </p>

            <ul className="mt-4 flex flex-col gap-2">
              {CONTACT_ITEMS.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-white/70">
                  <Check className="h-4 w-4 flex-shrink-0 text-[#C8963A]" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-3">
              <Link
                href={`tel:${CONTACT_INFO.phone}`}
                aria-label="Llamar ahora"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C8963A] py-3.5 text-base font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-[#b88534]"
              >
                <Phone className="h-5 w-5" />
                Llamar Ahora
              </Link>

              <Link
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contactar por WhatsApp"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 text-base font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-[#20BD5C]"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp
              </Link>

              <Link
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label="Escribir por email"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 py-3 text-sm text-white transition-all duration-300 hover:bg-white/10"
              >
                <Mail className="h-4 w-4" />
                Escribir por Email
              </Link>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  )
}

export default FAQSection
