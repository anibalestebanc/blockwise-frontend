# 🚀 BlockWise - Plataforma Inteligente de Análisis de Portafolios Cripto

<div align="center">

![BlockWise Logo](https://img.shields.io/badge/BlockWise-Crypto%20Portfolio%20Analysis-blue?style=for-the-badge&logo=bitcoin)

*Tu plataforma inteligente para analizar y optimizar portafolios de criptomonedas*

[![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.0.4-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.0-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)

</div>

---

## 📋 Descripción del Proyecto

**BlockWise** es una plataforma web moderna diseñada para ayudar a los usuarios a gestionar, analizar y optimizar sus portafolios de criptomonedas. La aplicación proporciona análisis inteligente, recomendaciones personalizadas y visualizaciones detalladas para tomar decisiones informadas sobre inversiones cripto.

### 🎯 Características Principales

- **📊 Gestión de Portafolio**: Agregar, editar y eliminar tokens de criptomonedas
- **🧠 Análisis Inteligente**: Recomendaciones basadas en IA para optimizar el portafolio
- **📈 Visualizaciones Avanzadas**: Gráficos interactivos de distribución y rendimiento
- **🎨 Interfaz Moderna**: Diseño responsive con tema oscuro/claro
- **⚡ Performance Optimizada**: Carga rápida y experiencia fluida
- **🔒 Seguridad**: Manejo seguro de datos y autenticación

---

## 🛠️ Tecnologías Utilizadas

### Frontend Core
- **React 19.1.0** - Biblioteca de interfaz de usuario
- **Vite 7.0.4** - Build tool y servidor de desarrollo
- **React Router DOM** - Navegación y routing
- **Axios** - Cliente HTTP para llamadas a API

### UI/UX
- **TailwindCSS** - Framework de CSS utility-first
- **Lucide React** - Iconos modernos y consistentes
- **Framer Motion** - Animaciones suaves (próximamente)
- **Recharts** - Gráficos interactivos (próximamente)

### Estado y Gestión
- **Zustand** - Gestión de estado global (próximamente)
- **React Context** - Estado local y providers

### Desarrollo
- **ESLint** - Linting de código
- **PostCSS** - Procesamiento de CSS
- **Autoprefixer** - Compatibilidad de navegadores

---

## 📁 Estructura del Proyecto

```
blockwise-frontend/
├── public/                    # Archivos estáticos
│   ├── index.html
│   └── vite.svg
├── src/
│   ├── app/                   # Configuración global
│   │   ├── App.jsx           # Componente principal
│   │   └── router.jsx        # Configuración de rutas
│   ├── shared/               # Componentes y lógica reutilizable
│   │   ├── components/       # Componentes UI genéricos
│   │   ├── hooks/           # Custom hooks reutilizables
│   │   └── utils/           # Funciones utilitarias
│   ├── entities/            # Modelos de dominio
│   │   └── portfolio.js     # Lógica del portafolio
│   ├── features/            # Features aisladas
│   │   ├── portfolio/       # Feature de portafolio
│   │   │   ├── components/  # Componentes específicos
│   │   │   ├── services/    # Llamadas API
│   │   │   └── hooks/       # Hooks específicos
│   │   ├── user/            # Feature de usuario
│   │   ├── riskProfile/     # Feature de perfil de riesgo
│   │   └── recommendations/ # Feature de recomendaciones
│   ├── pages/               # Vistas principales
│   │   ├── Home/           # Página de inicio
│   │   ├── Portfolio/      # Página de portafolio
│   │   └── Profile/        # Página de perfil
│   ├── widgets/            # Componentes compuestos
│   │   └── PortfolioChart.jsx
│   ├── config/             # Configuraciones
│   │   ├── api.js         # Configuración de API
│   │   └── env.js         # Variables de entorno
│   ├── assets/            # Recursos estáticos
│   ├── index.css          # Estilos globales
│   └── main.jsx           # Punto de entrada
├── .env                    # Variables de entorno
├── package.json           # Dependencias y scripts
├── vite.config.js        # Configuración de Vite
├── tailwind.config.js    # Configuración de TailwindCSS
├── postcss.config.js     # Configuración de PostCSS
└── README.md             # Documentación
```

---

## 🚀 Instalación y Configuración

### Prerrequisitos

- **Node.js** (versión 18 o superior)
- **npm** o **yarn**
- **Git**

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/blockwise-frontend.git
   cd blockwise-frontend
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   ```

   Editar `.env` con tus configuraciones:
   ```env
   VITE_API_URL=http://localhost:8000/api
   VITE_ENABLE_ANALYTICS=false
   ```

4. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador**
   ```
   http://localhost:5173
   ```

### Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build para producción
npm run preview      # Preview del build
npm run lint         # Linting del código
```

---

## 📱 Páginas y Features

### 🏠 Página de Inicio
- Dashboard principal con resumen del portafolio
- Métricas clave y gráficos de rendimiento
- Acceso rápido a funcionalidades principales

### 📊 Página de Portafolio
- **Gestión de Tokens**: Agregar, editar, eliminar criptomonedas
- **Visualización**: Gráficos de distribución y evolución
- **Análisis**: Métricas de diversificación y riesgo
- **Recomendaciones**: Sugerencias inteligentes de optimización

### 👤 Página de Perfil
- **Perfil de Riesgo**: Configuración de tolerancia al riesgo
- **Preferencias**: Configuración de notificaciones y alertas
- **Configuración**: Datos personales y seguridad

---

## 🎨 Diseño y UX

### Principios de Diseño
- **Minimalismo**: Interfaz limpia y enfocada
- **Responsive**: Optimizado para todos los dispositivos
- **Accesibilidad**: Cumplimiento de estándares WCAG
- **Performance**: Carga rápida y experiencia fluida

### Tema y Colores
- **Modo Claro**: Colores suaves y profesionales
- **Modo Oscuro**: Reducción de fatiga visual
- **Paleta Principal**: Azules y grises modernos
- **Acentos**: Verde para ganancias, rojo para pérdidas

---

## 🔧 Desarrollo

### Convenciones de Código

- **Arquitectura Modular**: Features aisladas y reutilizables
- **Componentes Funcionales**: React hooks y composición
- **Nomenclatura**: Descriptiva y consistente
- **Documentación**: JSDoc para funciones complejas

### Estructura de Commits

```bash
feat: agregar gestión de tokens
fix: corregir cálculo de ROI
docs: actualizar README
style: mejorar diseño del sidebar
refactor: optimizar hooks de portafolio
```

### Testing (Próximamente)

- **Unit Tests**: Vitest + React Testing Library
- **Integration Tests**: Testing de features completas
- **E2E Tests**: Cypress para flujos críticos

---

## 🤝 Contribución

### Cómo Contribuir

1. **Fork** el proyecto
2. **Crea** una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. **Push** a la rama (`git push origin feature/AmazingFeature`)
5. **Abre** un Pull Request

### Guías de Contribución

- Sigue las convenciones de código establecidas
- Asegúrate de que los tests pasen
- Documenta nuevas funcionalidades
- Mantén la cobertura de tests

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

---

## 🙏 Agradecimientos

- **React Team** por el increíble framework
- **Vite Team** por la herramienta de build
- **TailwindCSS** por el framework de CSS
- **Lucide** por los iconos hermosos

---

## 📞 Contacto

- **Desarrollador**: [Tu Nombre](https://github.com/tu-usuario)
- **Email**: tu-email@ejemplo.com
- **Proyecto**: [https://github.com/tu-usuario/blockwise-frontend](https://github.com/tu-usuario/blockwise-frontend)

---

<div align="center">

**⭐ Si te gusta este proyecto, dale una estrella en GitHub! ⭐**

</div>
