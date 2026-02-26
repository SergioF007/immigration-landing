'use client'

// 1. React y Next.js core (ninguno adicional necesario)

// 2. Librerías externas
import { motion } from 'framer-motion'
import {
  Shield,
  Globe,
  Clock,
  DollarSign,
  Users,
  FileCheck,
  Award,
  HeartHandshake,
} from 'lucide-react'

// 4. Tipos
import type { ElementType } from 'react'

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
  hidden:  { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

const statsContainerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
}

const statItemVariants = {
  hidden:  { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: 'easeOut' } },
}

const fadeInUpVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

// ─── Datos de la sección ──────────────────────────────────────────────────────
interface Differentiator {
  icon: ElementType
  title: string
  description: string
}

const DIFFERENTIATORS: Differentiator[] = [
  {
    icon: Shield,
    title: 'Representación Legal Certificada',
    description:
      'Abogados certificados ante el USCIS y cortes de inmigración en todos los estados.',
  },
  {
    icon: Globe,
    title: 'Atención 100% en Español',
    description:
      'Todo nuestro equipo es bilingüe. Nunca enfrentarás una barrera de idioma.',
  },
  {
    icon: Clock,
    title: 'Respuesta en Menos de 24 Horas',
    description:
      'Entendemos la urgencia de los casos migratorios. Respondemos rápido porque tu tiempo importa.',
  },
  {
    icon: DollarSign,
    title: 'Consulta Inicial Sin Costo',
    description:
      'Evaluamos tu caso sin cobrar un centavo. Solo pagas cuando decides trabajar con nosotros.',
  },
  {
    icon: Users,
    title: 'Equipo Multicultural',
    description:
      'Conocemos de primera mano la experiencia migrante. Tu historia nos importa porque es también la nuestra.',
  },
  {
    icon: FileCheck,
    title: 'Seguimiento Caso a Caso',
    description:
      'Monitoreo constante de tu expediente con actualizaciones regulares por WhatsApp o email.',
  },
  {
    icon: Award,
    title: 'Profesionales con más de 10+ Años de Experiencia',
    description:
      'Nuestro equipo acumula más de una década trabajando exclusivamente en derecho migratorio.',
  },
  {
    icon: HeartHandshake,
    title: 'Enfoque Humano y Compasivo',
    description:
      'Cada cliente es una familia. Trabajamos con empatía, paciencia y dedicación real.',
  },
]

const STATS = [
  { value: '10', suffix: '+',  label: 'Años de Experiencia'   },
  { value: '500', suffix: '+', label: 'Familias Asesoradas'   },
  { value: '100', suffix: '%', label: 'Atención en Español'   },
  { value: '24',  suffix: 'h', label: 'Tiempo de Respuesta'   },
]

const INSTITUTIONS = [
  { acronym: 'USCIS',     full: 'U.S. Citizenship'       },
  { acronym: 'ICE',       full: 'Immigration Enforcement' },
  { acronym: 'DOJ — EOIR', full: 'Immigration Courts'    },
  { acronym: 'DOS',       full: 'Consular Processing'     },
  { acronym: 'BIA',       full: 'Board of Appeals'        },
]

// ─── Componente ──────────────────────────────────────────────────────────────
const WhyUs = () => {
  return (
    <section id="nosotros" className="section-padding bg-[#0D2B55]">
      <div className="container-custom">

        {/* ── PARTE 1: Header ───────────────────────────────────────────── */}
        <motion.div
          className="text-center mb-16"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {/* Eyebrow pill — borde y fondo dorado suave sobre fondo navy */}
          <div className="inline-flex items-center border border-[#C8963A]/40 bg-[#C8963A]/10 px-4 py-2 rounded-full mb-5">
            <span className="text-[#C8963A] text-sm font-semibold tracking-wider uppercase">
              ¿Por qué elegirnos?
            </span>
          </div>

          {/* H2 */}
          <h2 className="font-sans text-3xl font-black leading-tight text-white lg:text-4xl">
            Experiencia que marca{' '}
            <span style={{ color: '#C8963A' }}>la diferencia</span>
          </h2>

          {/* Subtítulo */}
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-white/70">
            No somos solo abogados. Somos tu familia legal en Estados Unidos,
            comprometidos con tu historia y tu futuro.
          </p>
        </motion.div>

        {/* ── PARTE 2: Layout dos columnas ──────────────────────────────── */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">

          {/* ── Columna izquierda: lista de diferenciadores ── */}
          <motion.div
            variants={listContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {DIFFERENTIATORS.map((item, index) => {
              const Icon = item.icon
              const isLast = index === DIFFERENTIATORS.length - 1

              return (
                <motion.div
                  key={item.title}
                  variants={listItemVariants}
                  className={`flex items-start gap-4 py-5 px-3 rounded-xl hover:bg-white/[0.03] transition-colors duration-200 ${
                    !isLast ? 'border-b border-white/10' : ''
                  }`}
                >
                  {/* Ícono */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#C8963A]/15 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#C8963A]" />
                  </div>

                  {/* Texto */}
                  <div>
                    <p className="text-white font-bold text-base">{item.title}</p>
                    <p className="text-white/60 text-sm leading-relaxed mt-1">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* ── Columna derecha: stats + testimonio ── */}
          <div className="flex flex-col gap-4">

            {/* Stats grid 2x2 */}
            <motion.div
              className="grid grid-cols-2 gap-4"
              variants={statsContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              {STATS.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={statItemVariants}
                  className="bg-white/[0.08] rounded-2xl p-6 text-center hover:bg-white/[0.12] transition-colors duration-300"
                >
                  <p className="text-4xl font-black text-[#C8963A] leading-none">
                    {stat.value}
                    <span className="text-2xl">{stat.suffix}</span>
                  </p>
                  <p className="text-white/70 text-sm mt-2 font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Tarjeta de testimonio destacado */}
            <motion.div
              className="rounded-2xl p-6 border border-[#C8963A]/20 bg-gradient-to-br from-[#C8963A]/20 to-[#C8963A]/5"
              variants={fadeInUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: 0.4 }}
            >
              {/* Comillas decorativas */}
              <p className="text-6xl text-[#C8963A]/30 font-serif leading-none select-none">
                &ldquo;
              </p>

              {/* Texto del testimonio */}
              <p className="text-white/80 text-sm leading-relaxed italic -mt-3">
                Llegué a Estados Unidos sin saber nada del proceso.
                Inmigración Activa Legal me guió en cada paso.
                Hoy tengo mi Green Card y mi familia está reunida.
              </p>

              {/* Autor */}
              <div className="flex items-center gap-3 mt-4">
                <div className="w-10 h-10 rounded-full bg-[#C8963A] flex items-center justify-center text-white font-bold flex-shrink-0">
                  M
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">María González</p>
                  <p className="text-white/50 text-xs">Venezuela → Los Ángeles, CA</p>
                </div>
              </div>

              {/* Estrellas */}
              <p className="text-[#C8963A] text-xs mt-3 tracking-wide">★★★★★</p>
            </motion.div>
          </div>
        </div>

        {/* ── PARTE 3: Barra de instituciones ───────────────────────────── */}
        {/*
          Trust signals institucionales: para clientes de inmigración,
          ver "USCIS", "DOJ", "BIA" comunica que el abogado conoce
          el sistema real — no es un notario o gestor informal.
          Reduce el miedo al fraude, que es la barrera #1 en este mercado.
        */}
        <motion.div
          className="mt-16 rounded-2xl border border-white/10 bg-white/5 p-6"
          variants={fadeInUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          transition={{ delay: 0.2 }}
        >
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-wider text-white/40">
            TRABAJAMOS CON Y ANTE
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-8">
            {INSTITUTIONS.map((inst) => (
              <div key={inst.acronym} className="flex flex-col items-center gap-1">
                <div className="rounded-lg bg-white/10 px-5 py-3 hover:bg-white/15 hover:text-white/80 transition-colors duration-200 cursor-default">
                  <span className="text-white/60 font-bold text-sm tracking-wide">
                    {inst.acronym}
                  </span>
                </div>
                <span className="text-white/30 text-xs">{inst.full}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default WhyUs
