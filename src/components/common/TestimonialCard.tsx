// Server Component — sin 'use client'.
// Soporta dos modos: tarjeta de texto y tarjeta de video (YouTube).
// Para agregar un nuevo testimonio: añadir un objeto a TESTIMONIALS_DATA en constants.ts.
// Para agregar video: incluir videoUrl: "https://youtu.be/VIDEO_ID" en el objeto.

// 2. Librerías externas
import { MapPin, CheckCircle2, Calendar, PlayCircle } from 'lucide-react'

// 4. Tipos
import type { Testimonial } from '@/types'

// 5. Utilidades
import { cn } from '@/lib/utils'

// ─── Props ───────────────────────────────────────────────────────────────────
interface TestimonialCardProps {
  testimonial: Testimonial
  index: number
}

// ─── Helper: extrae el ID de YouTube de cualquier formato de URL ─────────────
// Soporta: youtu.be/ID · youtube.com/watch?v=ID · youtube.com/embed/ID
const getYouTubeId = (url: string): string | null => {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([^&\n?#]+)/
  )
  return match?.[1] ?? null
}

// ─── Componente ──────────────────────────────────────────────────────────────
const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
  const hasVideo  = Boolean(testimonial.videoUrl)
  const videoId   = testimonial.videoUrl ? getYouTubeId(testimonial.videoUrl) : null
  const filledStars = testimonial.rating
  const emptyStars  = 5 - testimonial.rating

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-white rounded-2xl border border-gray-100',
        'hover:border-[#0D2B55]/15 hover:shadow-lg hover:shadow-[#0D2B55]/[0.06]',
        'transition-all duration-300 flex flex-col h-full'
      )}
    >
      {/* ── Bloque de video (solo si hay videoUrl) ── */}
      {hasVideo && (
        <a
          href={testimonial.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver testimonio en video de ${testimonial.name}`}
          className="block relative h-44 overflow-hidden group/video flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #0D2B55 0%, #1A56A0 100%)' }}
        >
          {/* Si hay ID de YouTube válido, muestra el thumbnail real */}
          {videoId && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
              alt={`Testimonio de ${testimonial.name}`}
              className="w-full h-full object-cover opacity-70 group-hover/video:opacity-80 transition-opacity"
            />
          )}

          {/* Overlay con play button */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <div className="w-14 h-14 rounded-full bg-white/20 border-2 border-white/50 flex items-center justify-center group-hover/video:scale-110 transition-transform duration-300">
              <PlayCircle className="w-8 h-8 text-white" />
            </div>
            <span className="text-white/90 text-xs font-semibold tracking-wide">
              Ver testimonio
            </span>
          </div>

          {/* Badge tipo de caso sobre el video */}
          <span className="absolute top-3 right-3 bg-[#C8963A] text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            {testimonial.caseType}
          </span>
        </a>
      )}

      {/* ── Contenido de la card ── */}
      <div className="p-6 flex flex-col flex-1">

        {/* Comilla decorativa — solo en cards sin video */}
        {!hasVideo && (
          <span
            aria-hidden="true"
            className="absolute top-4 right-5 text-8xl font-serif text-[#0D2B55]/[0.06] leading-none select-none"
          >
            ❝
          </span>
        )}

        {/* Header: avatar + nombre + badge (badge solo en tarjetas de texto) */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-base flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #0D2B55 0%, #1A56A0 100%)' }}
            >
              {testimonial.name[0]}
            </div>
            <div>
              <p className="text-[#0F1C2E] font-bold text-sm leading-tight">
                {testimonial.name}
              </p>
              <p className="flex items-center gap-1 text-[#4A5568] text-xs mt-0.5">
                <MapPin className="w-3 h-3 flex-shrink-0" />
                {testimonial.country} → Estados Unidos
              </p>
            </div>
          </div>

          {/* Badge solo cuando no hay video (en video ya va sobre la imagen) */}
          {!hasVideo && (
            <span className="flex-shrink-0 bg-[#0D2B55]/[0.08] text-[#0D2B55] text-xs font-semibold px-2.5 py-1 rounded-full ml-2">
              {testimonial.caseType}
            </span>
          )}
        </div>

        {/* Estrellas */}
        <div className="flex gap-0.5 mb-3" aria-label={`${testimonial.rating} de 5 estrellas`}>
          {Array.from({ length: filledStars }).map((_, i) => (
            <span key={`f-${i}`} className="text-sm text-[#C8963A]">★</span>
          ))}
          {Array.from({ length: emptyStars }).map((_, i) => (
            <span key={`e-${i}`} className="text-sm text-gray-200">★</span>
          ))}
        </div>

        {/* Texto del testimonio */}
        <p className="text-[#4A5568] text-sm leading-relaxed italic flex-1">
          &ldquo;{testimonial.text}&rdquo;
        </p>

        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-[#4A5568]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] flex-shrink-0" />
            Caso verificado
          </div>
          <p className="flex items-center gap-1 text-xs text-[#4A5568]">
            <Calendar className="w-3 h-3" />
            {testimonial.caseType}
          </p>
        </div>
      </div>
    </div>
  )
}

export default TestimonialCard
