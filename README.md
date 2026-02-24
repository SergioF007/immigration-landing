# Landing Page Inmigración

Landing page profesional para empresa de servicios de inmigración, construida con tecnologías modernas de frontend.

## 🚀 Stack Tecnológico

- **Framework**: Next.js 14 con App Router
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Componentes**: shadcn/ui
- **Animaciones**: Framer Motion
- **Iconos**: Lucide React

## 📁 Arquitectura del Proyecto

```
src/
├── app/                    # Páginas y layouts (Next.js App Router)
│   ├── layout.tsx         # Layout raíz de la aplicación
│   ├── page.tsx           # Página principal
│   └── globals.css        # Estilos globales y variables CSS
├── components/            # Componentes reutilizables
│   ├── layout/            # Componentes de layout (Header, Footer)
│   └── sections/          # Secciones de la landing page
├── lib/                   # Utilidades y configuraciones
└── types/                 # Definiciones TypeScript globales

assets/                    # Imágenes, iconos y fuentes locales
```

## 🛠️ Comandos Básicos

### Instalación de dependencias
```bash
npm install
```

### Entorno de desarrollo
```bash
npm run dev
```

### Construcción para producción
```bash
npm run build
```

### Inicio en producción
```bash
npm start
```

### Linting
```bash
npm run lint
```

## 🎨 Características

- Diseño responsive y moderno
- Animaciones suaves con Framer Motion
- Componentes accesibles con shadcn/ui
- Optimización automática de imágenes
- SEO optimizado
- TypeScript para mayor robustez

## 📦 Dependencias Adicionales

- `framer-motion`: Animaciones y transiciones fluidas
- `lucide-react`: Iconos modernos y consistentes
- `shadcn/ui`: Componentes UI reutilizables y accesibles

## 🔧 Configuración

La configuración de Tailwind CSS incluye variables CSS personalizadas para facilitar el mantenimiento de la paleta de colores. Las fuentes Inter y Playfair Display están optimizadas para legibilidad y jerarquía visual.