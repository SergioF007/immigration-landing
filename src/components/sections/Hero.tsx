// Server Component — sin 'use client': no hay hooks ni eventos del navegador.
// Las animaciones son CSS puro (keyframes en globals.css) con animationFillMode:'both'
// para que los elementos empiecen en opacity:0 antes de que el navegador pinte.

// 1. React y Next.js core
import Link from 'next/link'

// 2. Librerías externas
import { Sparkles, CheckCircle2, ArrowRight, MessageCircle } from 'lucide-react'

// 5. Constantes y utilidades
import { CONTACT_INFO } from '@/lib/constants'

// ─── Datos locales del Hero ──────────────────────────────────────────────────
const TRUST_ITEMS = [
  'Consulta 100% gratuita',
  'Respuesta en 24 horas',
  'Atención en español',
]

// Avatares apilados — iniciales de los testimonios reales del proyecto
const AVATARS = [
  { initial: 'M', bg: 'bg-[#0D2B55]' },
  { initial: 'C', bg: 'bg-[#C8963A]' },
  { initial: 'A', bg: 'bg-[#1A56A0]' },
  { initial: 'J', bg: 'bg-[#0D2B55]' },
  { initial: 'L', bg: 'bg-[#C8963A]' },
]

// ─── Componente Hero ─────────────────────────────────────────────────────────
const Hero = () => {
  // Limpia el número a solo dígitos para el formato wa.me (ej: +1 (555)... → 15559876543)
  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, '')}`

  return (
    <section
      id="inicio"
      className="relative min-h-[90vh] overflow-hidden bg-[#F8FAFC]"
    >
      {/* ── Blur spots decorativos ─────────────────────────────────────────── */}
      {/*
        Fondo blanco + manchas de color con blur extremo = sensación "apple/stripe".
        La opacidad al 5% aporta identidad cromática sin competir con el contenido.
        Es el equivalente frontend a un middleware que aplica color sin bloquear el flujo.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[600px] w-[600px] rounded-full bg-[#0D2B55]/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[400px] w-[400px] rounded-full bg-[#C8963A]/5 blur-3xl"
      />

      {/* ── Contenido ─────────────────────────────────────────────────────── */}
      <div className="container-custom relative z-10 pt-28 pb-12 md:pt-32 lg:pt-36 lg:pb-16">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.3fr] lg:gap-28">

          {/* ── Columna izquierda: copy ──────────────────────────────────── */}
          {/* order-2: en mobile aparece DEBAJO del video (order-1) */}
          <div className="order-2 flex flex-col gap-7 lg:order-1">

            {/* Badge de credibilidad */}
            <div
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#C8963A]/30 bg-[#C8963A]/10 px-4 py-2"
              style={{ animation: 'heroFadeUp 0.6s ease-out 0.1s both' }}
            >
              <Sparkles size={15} style={{ color: '#C8963A' }} />
              <span className="text-sm font-semibold" style={{ color: '#C8963A' }}>
                Especialistas certificados en inmigración USA
              </span>
            </div>

            {/* H1 — Inter black, sin Playfair, para modernismo y legibilidad */}
            <h1
              className="flex flex-col gap-1 font-sans"
              style={{ animation: 'heroFadeUp 0.5s ease-out 0.2s both' }}
            >
              <span className="text-3xl font-black leading-tight text-[#0F1C2E] lg:text-5xl xl:text-6xl">
                Obtén tu estatus
              </span>
              <span className="text-3xl font-black leading-tight text-[#0F1C2E] lg:text-5xl xl:text-6xl">
                migratorio
              </span>
              {/* Highlight en caja navy — ancla visual del headline */}
              <span className="text-3xl font-black leading-tight lg:text-5xl xl:text-6xl">
                <span className="inline-block rounded-lg bg-[#0D2B55] px-4 py-1 text-white">
                  sin complicaciones.
                </span>
              </span>
            </h1>

            {/* Subtítulo */}
            <p
              className="max-w-lg text-lg font-normal leading-relaxed text-[#4A5568]"
              style={{ animation: 'heroFadeUp 0.5s ease-out 0.3s both' }}
            >
              Abogados con más de 10 años de experiencia ayudando
              a familias latinas a construir su vida en Estados Unidos.
            </p>

            {/* Trust indicators — 3 checks en fila */}
            <div
              className="flex flex-col gap-2 sm:flex-row sm:gap-6"
              style={{ animation: 'heroFadeUp 0.5s ease-out 0.4s both' }}
            >
              {TRUST_ITEMS.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="flex-shrink-0" style={{ color: '#16A34A' }} />
                  <span className="text-sm font-medium text-[#4A5568]">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div
              className="flex flex-col gap-3 sm:flex-row"
              style={{ animation: 'heroFadeUp 0.5s ease-out 0.5s both' }}
            >
              <Link
                href="#contacto"
                aria-label="Evalúa tu caso gratis con nuestros expertos"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#0D2B55] px-8 py-4 text-base font-bold text-white shadow-lg shadow-[#0D2B55]/25 transition-all duration-300 hover:scale-105 hover:bg-[#0D2B55]/90"
              >
                Evalúa tu caso gratis
                <ArrowRight size={18} />
              </Link>

              {/*
                WhatsApp es crítico para conversión con clientes latinos:
                - Canal de confianza: los usuarios latinos prefieren WhatsApp
                  sobre formularios fríos. Es donde ya hablan con familia y amigos.
                - Barrera mínima: un tap abre una conversación directa, sin registro.
                - Señal de cercanía: una empresa con WhatsApp activo transmite
                  accesibilidad y trato humano, valores clave en servicios legales.
              */}
              <Link
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contáctanos por WhatsApp"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:bg-[#20BD5C] hover:scale-105"
              >
                <MessageCircle size={18} />
                Escríbenos por WhatsApp
              </Link>
            </div>

            {/* Social proof — avatares apilados + estrellas */}
            <div
              className="flex items-center gap-4"
              style={{ animation: 'heroFadeUp 0.5s ease-out 0.6s both' }}
            >
              <div className="flex -space-x-2">
                {AVATARS.map(({ initial, bg }) => (
                  <div
                    key={initial}
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white ring-2 ring-white ${bg}`}
                    aria-hidden="true"
                  >
                    {initial}
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold" style={{ color: '#C8963A' }}>★★★★★</span>
                <span className="text-sm font-medium text-[#4A5568]">
                  500+ familias ya confiaron en nosotros
                </span>
              </div>
            </div>
          </div>

          {/* ── Columna derecha: video ───────────────────────────────────── */}
          {/* order-1: en mobile aparece ARRIBA del contenido */}
          <div
            className="relative order-1 lg:order-2"
            style={{ animation: 'heroFadeScale 0.8s ease-out 0.3s both' }}
          >
            {/* Badge "Consultas disponibles hoy" — reemplaza el genérico "Caso Aprobado" */}
            <div className="absolute -top-4 left-6 z-20 flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-xl">
              <div className="h-2 w-2 animate-pulse rounded-full bg-[#16A34A]" />
              <span className="text-sm font-semibold text-[#0F1C2E]">
                Consultas disponibles hoy
              </span>
            </div>

            {/* Contenedor del video */}
            <div className="relative h-[260px] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5 md:h-[480px] lg:h-[560px]">

              {/*
                <video> nativo: Next.js no tiene next/video. El archivo en /public
                se sirve estático. muted es requisito del browser para autoPlay:
                sin él, Chrome/Safari bloquean la reproducción automática
                (política anti-intrusión de audio). playsInline evita que iOS
                fuerce pantalla completa rompiendo el layout.
              */}
              <video
                src="/hero-video.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />

              {/* Overlay sutil — oscurece bordes sin tapar el video */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

              {/*
                Glassmorphism card: bg semi-transparente + backdrop-blur.
                El efecto "vidrio esmerilado" funciona bien SOLO cuando hay
                contenido visible detrás (el video aquí). En fondos sólidos
                queda plano e inútil — por eso no se usa en otras secciones.
                backdrop-blur-md desenfoca lo que está detrás del div,
                creando la ilusión de cristal con el video de fondo.
              */}
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/25 bg-white/15 p-5 backdrop-blur-md">
                <p className="mb-3 text-sm font-bold text-white">
                  ¿Listo para comenzar?
                </p>
                <Link
                  href="#contacto"
                  aria-label="Hablar con un experto en inmigración"
                  className="block w-full rounded-xl py-3 text-center text-sm font-bold text-white transition-all duration-300 hover:opacity-90"
                  style={{ backgroundColor: '#C8963A' }}
                >
                  Hablar con un Experto →
                </Link>
                <p className="mt-2 text-center text-xs text-white/80">
                  ★★★★★ 4.9 · +500 reseñas
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
