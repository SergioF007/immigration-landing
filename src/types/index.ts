// Definiciones globales de tipos TypeScript para Inmigración Activa Legal

export interface Service {
  id: string
  title: string
  description: string
  icon: string
  highlighted: boolean
}

export interface Testimonial {
  id: string
  name: string
  country: string
  text: string
  rating: number
  caseType: string
  videoUrl?: string  // URL de YouTube opcional — ej: "https://youtu.be/VIDEO_ID"
}

export interface FAQ {
  id: string
  question: string
  answer: string
}

export interface ContactInfo {
  phone: string
  whatsapp: string
  email: string
  address: string
  schedule: string
  socialLinks: {
    facebook: string
    instagram: string
    linkedin: string
  }
}

export interface CompanyInfo {
  name: string
  tagline: string
  description: string
  foundedYear: number
  casesResolved: number
  successRate: number
  yearsExperience: number
}

export interface NavLinkItem {
  label: string
  href: string
}