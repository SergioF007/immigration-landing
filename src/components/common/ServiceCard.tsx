// Server Component — sin 'use client'.
// Recibe los datos del servicio y el índice para calcular el delay del stagger.
// La animación es CSS puro (keyframe heroFadeUp de globals.css) con animationDelay
// calculado en el servidor: index * 0.1s — mismo patrón que un pipeline con backoff.

// 1. React y Next.js core (ninguno necesario — JSX es suficiente en Server Components)

// 2. Librerías externas
import {
  ArrowRight,
  ShieldCheck,
  Briefcase,
  Home,
  Award,
  FileText,
  Users,
} from 'lucide-react'

// 4. Tipos
import type { Service } from '@/types'

// 5. Constantes y utilidades
import { cn } from '@/lib/utils'

// ─── Props ───────────────────────────────────────────────────────────────────
interface ServiceCardProps {
  service: Service
  index: number
}

// ─── Mapeo de string → componente Lucide ─────────────────────────────────────
// Equivale a un registry pattern de backend: el cliente envía un string (service.icon)
// y el servidor resuelve qué implementación concreta usar. Type-safe con keyof typeof.
const iconMap = {
  ShieldCheck,
  Briefcase,
  Home,
  Award,
  FileText,
  Users,
} as const

// ─── Componente ──────────────────────────────────────────────────────────────
const ServiceCard = ({ service, index }: ServiceCardProps) => {
  const IconComponent = iconMap[service.icon as keyof typeof iconMap]

  return (
    <div
      className={cn(
        'relative bg-white rounded-2xl p-7 border border-gray-100',
        'hover:border-[#0D2B55]/20 hover:shadow-[0_20px_40px_rgba(13,43,85,0.08)]',
        'transition-all duration-300 cursor-pointer group',
        service.highlighted && 'ring-2 ring-[#0D2B55]/20 bg-gradient-to-br from-white to-[#0D2B55]/[0.03]'
      )}
      style={{
        animation: 'heroFadeUp 0.5s ease-out both',
        animationDelay: `${0.1 + index * 0.1}s`,
      }}
    >
      {/* Badge "Más solicitado" — solo en servicios highlighted */}
      {service.highlighted && (
        <span className="absolute -top-3 right-4 bg-[#C8963A] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
          Más solicitado
        </span>
      )}

      {/* Ícono — fondo sólido navy en highlighted, suave en el resto */}
      <div
        className={cn(
          'w-14 h-14 rounded-2xl mb-5 flex items-center justify-center',
          'group-hover:scale-110 transition-transform duration-300',
          service.highlighted ? 'bg-[#0D2B55]' : 'bg-[#0D2B55]/[0.08]'
        )}
      >
        {IconComponent && (
          <IconComponent
            className="w-7 h-7"
            style={{ color: service.highlighted ? 'white' : '#0D2B55' }}
          />
        )}
      </div>

      {/* Título */}
      <h3 className="text-xl font-bold text-[#0F1C2E] mb-3 group-hover:text-[#0D2B55] transition-colors duration-300">
        {service.title}
      </h3>

      {/* Descripción — line-clamp-3 normaliza las cards a la misma altura */}
      <p className="text-[#4A5568] text-sm leading-relaxed line-clamp-3">
        {service.description}
      </p>

      {/* Link de acción — gap aumenta en hover via group para dar sensación de movimiento */}
      <div className="mt-5 flex items-center gap-2 group-hover:gap-3 transition-all duration-300 text-[#0D2B55] text-sm font-semibold">
        <span>Saber más</span>
        <ArrowRight className="w-4 h-4 flex-shrink-0" />
      </div>
    </div>
  )
}

export default ServiceCard
