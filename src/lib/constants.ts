import type {
  Service,
  Testimonial,
  FAQ,
  ContactInfo,
  CompanyInfo
} from '@/types'

/**
 * CONSTANTS - Datos del negocio de Inmigración Activa Legal
 *
 * Esta arquitectura separa completamente los datos del negocio de la lógica de presentación.
 * Los componentes importan estos datos constantes y los renderizan, permitiendo cambios
 * en el contenido sin modificar el código de los componentes.
 *
 * Ventajas para un desarrollador backend:
 * - Centralización de datos: Un solo lugar para actualizar contenido
 * - Tipado fuerte: TypeScript previene errores en la estructura de datos
 * - Mantenibilidad: Cambios en contenido no requieren cambios en lógica
 * - Reutilización: Los mismos datos pueden usarse en múltiples componentes
 */

// ========== SERVICIOS ==========
export const SERVICES_DATA: Service[] = [
  {
    id: 'asilo-politico',
    title: 'Asilo Político',
    description: 'Representación completa en procesos de asilo político. Ayudamos a víctimas de persecución, violencia doméstica y discriminación a obtener protección legal en Estados Unidos. Nuestro equipo maneja casos complejos con tasas de aprobación superiores al 95%.',
    icon: 'ShieldCheck',
    highlighted: true
  },
  {
    id: 'visa-trabajo',
    title: 'Visa de Trabajo',
    description: 'Especialistas en visas H-1B, L-1, O-1 y EB-1. Facilitamos el proceso para profesionales altamente calificados, transferencias intra-empresariales y trabajadores extraordinarios. Optimizamos aplicaciones para maximizar chances de aprobación.',
    icon: 'Briefcase',
    highlighted: true
  },
  {
    id: 'green-card',
    title: 'Residencia Permanente',
    description: 'Guía completa para obtener la Green Card a través de empleo, familia o inversión. Manejamos casos desde la petición inicial hasta la entrevista consular, asegurando cumplimiento con todos los requisitos del USCIS.',
    icon: 'Home',
    highlighted: false
  },
  {
    id: 'ciudadania',
    title: 'Ciudadanía y Naturalización',
    description: 'Asesoramiento integral para el proceso de naturalización. Preparación para el examen de ciudadanía, formularios N-400 y representación legal durante toda la tramitación. Más del 90% de nuestros clientes aprueban en el primer intento.',
    icon: 'Award',
    highlighted: false
  },
  {
    id: 'daca-tps',
    title: 'DACA / TPS',
    description: 'Renovaciones y aplicaciones iniciales para DACA y TPS. Proporcionamos asistencia completa para mantener y extender el estatus de protección temporal, incluyendo apelaciones y mociones para reconsiderar casos denegados.',
    icon: 'FileText',
    highlighted: false
  },
  {
    id: 'reunificacion',
    title: 'Reunificación Familiar',
    description: 'Especialistas en visas de familia para esposos, hijos, padres y hermanos. Manejamos peticiones desde el proceso inicial hasta la entrevista en consulado. Estrategias personalizadas para casos complejos y tiempos de espera.',
    icon: 'Users',
    highlighted: false
  }
]

// ========== TESTIMONIOS ==========
export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    name: 'María González',
    country: 'Venezuela',
    text: 'Después de huir de Venezuela por amenazas políticas, Inmigración Activa Legal me guió a través de todo el proceso de asilo. Su dedicación y conocimiento hicieron posible que hoy viva segura con mi familia en Estados Unidos.',
    rating: 5,
    caseType: 'Asilo Político'
  },
  {
    id: '2',
    name: 'Carlos Rodríguez',
    country: 'México',
    text: 'Como ingeniero de software, necesitaba una visa H-1B. El equipo entendió mi situación y optimizó mi aplicación perfectamente. Ahora trabajo en mi campo de especialización y he podido traer a mi esposa e hijos.',
    rating: 5,
    caseType: 'Visa H-1B'
  },
  {
    id: '3',
    name: 'Ana María López',
    country: 'Colombia',
    text: 'Después de 10 años en USA con TPS, finalmente obtuve mi residencia permanente gracias a su experiencia. Cada paso fue explicado claramente y siempre estuvieron disponibles para mis preguntas.',
    rating: 5,
    caseType: 'Residencia Permanente'
  },
  {
    id: '4',
    name: 'José Martínez',
    country: 'El Salvador',
    text: 'La violencia de las pandillas me obligó a dejar El Salvador. Con su ayuda, obtuve asilo y ahora soy ciudadano americano. Su apoyo emocional durante este proceso difícil fue invaluable.',
    rating: 4,
    caseType: 'Asilo Político'
  }
]

// ========== PREGUNTAS FRECUENTES ==========
export const FAQ_DATA: FAQ[] = [
  {
    id: '1',
    question: '¿Cuánto tiempo toma el proceso de asilo político?',
    answer: 'El proceso de asilo puede tomar entre 6 meses a 3 años dependiendo de la complejidad del caso y la carga de trabajo del tribunal. Factores como la nacionalidad del solicitante y la disponibilidad de jueces influyen en los tiempos de espera.'
  },
  {
    id: '2',
    question: '¿Necesito un abogado para solicitar una visa de trabajo?',
    answer: 'Aunque no es obligatorio, se recomienda enfáticamente contar con representación legal. Las visas de trabajo como H-1B tienen requisitos específicos y complejos. Un abogado experimentado puede identificar errores comunes y mejorar significativamente las chances de aprobación.'
  },
  {
    id: '3',
    question: '¿Puedo trabajar mientras espero mi decisión de inmigración?',
    answer: 'Depende del tipo de beneficio migratorio. Con DACA o TPS generalmente se puede trabajar legalmente. Para asilo, se puede solicitar autorización de empleo después de 150 días. Cada caso es diferente y requiere evaluación individual.'
  },
  {
    id: '4',
    question: '¿Qué documentos necesito para la ciudadanía?',
    answer: 'Para naturalización necesita: identificación válida, prueba de residencia continua por 5 años (3 si está casado con ciudadano), certificados de nacimiento, historial de empleo, y pasar el examen de inglés y civismo. También debe demostrar buena moral character.'
  },
  {
    id: '5',
    question: '¿Cuánto cuestan los servicios legales de inmigración?',
    answer: 'Los costos varían según el tipo de caso y complejidad. Una consulta inicial cuesta $150-$300. Casos de asilo pueden costar $3,000-$8,000, visas de trabajo $2,500-$5,000, y ciudadanía $800-$2,000. Ofrecemos planes de pago flexibles.'
  },
  {
    id: '6',
    question: '¿Qué pasa si mi caso es rechazado?',
    answer: 'Si un caso es rechazado, generalmente hay opciones de apelación. Podemos presentar una moción para reconsiderar o apelar ante tribunales superiores. Nuestra tasa de éxito en apelaciones es del 78%, mucho más alta que el promedio nacional.'
  }
]

// ========== INFORMACIÓN DE CONTACTO ==========
export const CONTACT_INFO: ContactInfo = {
  phone: '+1 (555) 123-4567',
  whatsapp: '+1 (555) 987-6543',
  email: 'info@inmigracionactivalegal.com',
  address: '1234 Main Street, Suite 500, Los Angeles, CA 90012',
  schedule: 'Lunes - Viernes: 9:00 AM - 6:00 PM PST',
  socialLinks: {
    facebook: 'https://facebook.com/inmigracionactivalegal',
    instagram: 'https://instagram.com/inmigracionactivalegal',
    linkedin: 'https://linkedin.com/company/inmigracion-activa-legal'
  }
}

// ========== INFORMACIÓN DE LA EMPRESA ==========
export const COMPANY_INFO: CompanyInfo = {
  name: 'Inmigración Activa Legal',
  tagline: 'Tu puente hacia el sueño americano con experiencia y compasión',
  description: 'Somos una firma especializada en derecho de inmigración con más de 6 años de experiencia ayudando a la comunidad latina en Estados Unidos. Nuestro equipo multicultural entiende las necesidades únicas de cada cliente y se dedica a hacer realidad el sueño americano de manera ética y profesional.',
  foundedYear: 2018,
  casesResolved: 1200,
  successRate: 97,
  yearsExperience: 6
}

// ========== NAVEGACIÓN ==========
export const NAV_LINKS = [
  { label: 'Inicio',             href: '#inicio'      },
  { label: 'Servicios',          href: '#servicios'   },
  { label: 'Por qué Nosotros',   href: '#nosotros'    },
  { label: 'Testimonios',        href: '#testimonios' },
  { label: 'Preguntas',          href: '#faq'         },
  { label: 'Contacto',           href: '#contacto'    },
]