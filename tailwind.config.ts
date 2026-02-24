import type { Config } from 'tailwindcss'

const config: Config = {
  // Configuración del modo oscuro (deshabilitado por simplicidad)
  darkMode: ["class"],

  // Archivos donde Tailwind buscará clases CSS
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],

  theme: {
    // Extensión del tema base de Tailwind
    extend: {
      // Variables CSS personalizadas para colores de Inmigración Activa Legal
      colors: {
        // Colores primarios - Deep Navy
        primary: {
          50: 'var(--primary-50)',
          100: 'var(--primary-100)',
          200: 'var(--primary-200)',
          300: 'var(--primary-300)',
          400: 'var(--primary-400)',
          500: 'var(--primary-500)',    // #0D2B55 - Deep Navy principal
          600: 'var(--primary-600)',
          700: 'var(--primary-700)',
          800: 'var(--primary-800)',
          900: 'var(--primary-900)',
        },
        // Colores secundarios - Gold Warm
        secondary: {
          50: 'var(--secondary-50)',
          100: 'var(--secondary-100)',
          200: 'var(--secondary-200)',
          300: 'var(--secondary-300)',
          400: 'var(--secondary-400)',
          500: 'var(--secondary-500)',  // #C8963A - Gold Warm
          600: 'var(--secondary-600)',
          700: 'var(--secondary-700)',
          800: 'var(--secondary-800)',
          900: 'var(--secondary-900)',
        },
        // Colores de acento - Liberty Blue
        accent: {
          50: 'var(--accent-50)',
          100: 'var(--accent-100)',
          200: 'var(--accent-200)',
          300: 'var(--accent-300)',
          400: 'var(--accent-400)',
          500: 'var(--accent-500)',     // #1A56A0 - Liberty Blue
          600: 'var(--accent-600)',
          700: 'var(--accent-700)',
          800: 'var(--accent-800)',
          900: 'var(--accent-900)',
        },
        // Colores únicos para fondos y texto
        background: {
          light: 'var(--bg-light)',       // #F8FAFC - Snow White
          soft: 'var(--bg-soft)',         // #EEF2F7 - Navy Soft
        },
        text: {
          dark: 'var(--text-dark)',       // #0F1C2E - Ink Navy
          muted: 'var(--text-muted)',     // #4A5568 - Slate
        },
        // Color de éxito
        success: 'var(--success)',         // #16A34A - Liberty Green
      },

      // Configuración de fuentes
      fontFamily: {
        sans: ['Inter', 'sans-serif'],      // Para texto del cuerpo
        serif: ['Playfair Display', 'serif'], // Para títulos
      },

      // Imágenes de fondo personalizadas
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },

  // Plugins adicionales (se agregarán más con shadcn/ui)
  plugins: [],
}

export default config