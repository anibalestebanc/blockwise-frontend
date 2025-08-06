# 🤝 Guía de Contribución - BlockWise

¡Gracias por tu interés en contribuir a BlockWise! Este documento te ayudará a entender cómo puedes participar en el desarrollo del proyecto.

## 📋 Tabla de Contenidos

- [Configuración del Entorno](#configuración-del-entorno)
- [Arquitectura del Proyecto](#arquitectura-del-proyecto)
- [Convenciones de Código](#convenciones-de-código)
- [Flujo de Trabajo](#flujo-de-trabajo)
- [Testing](#testing)
- [Deployment](#deployment)

## 🛠️ Configuración del Entorno

### Prerrequisitos

- **Node.js** 18+
- **npm** 8+ o **yarn** 1.22+
- **Git** 2.30+
- **VS Code** (recomendado) con extensiones:
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - Auto Rename Tag

### Configuración Inicial

1. **Fork y clone el repositorio**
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
   cp env.example .env
   ```

4. **Verificar instalación**
   ```bash
   npm run dev
   ```

## 🏗️ Arquitectura del Proyecto

### Estructura de Carpetas

```
src/
├── app/                    # Configuración global
│   ├── App.jsx           # Componente raíz
│   └── router.jsx        # Configuración de rutas
├── shared/               # Código reutilizable
│   ├── components/       # Componentes UI genéricos
│   ├── hooks/           # Custom hooks
│   └── utils/           # Funciones utilitarias
├── entities/            # Modelos de dominio
├── features/            # Features aisladas
├── pages/               # Vistas principales
├── widgets/             # Componentes compuestos
└── config/              # Configuraciones
```

### Principios de Arquitectura

1. **Modular First**: Cada feature debe ser independiente
2. **Single Responsibility**: Cada archivo tiene una responsabilidad clara
3. **Composition over Inheritance**: Preferir composición
4. **Separation of Concerns**: Separar lógica de negocio de UI

## 📝 Convenciones de Código

### Nomenclatura

- **Archivos**: `camelCase.jsx` (componentes), `kebab-case.js` (utilidades)
- **Componentes**: `PascalCase` (ej: `PortfolioCard`)
- **Funciones**: `camelCase` (ej: `calculatePortfolioValue`)
- **Constantes**: `UPPER_SNAKE_CASE` (ej: `API_ENDPOINTS`)
- **Variables**: `camelCase` (ej: `portfolioData`)

### Estructura de Componentes

```jsx
import React from 'react';
import PropTypes from 'prop-types';

/**
 * Descripción del componente
 * @param {Object} props - Props del componente
 * @param {string} props.title - Título del componente
 * @param {Function} props.onClick - Función de click
 */
const MyComponent = ({ title, onClick, children }) => {
  // Hooks al inicio
  const [state, setState] = useState();

  // Funciones auxiliares
  const handleClick = () => {
    // lógica
  };

  // Render
  return (
    <div className="my-component">
      <h1>{title}</h1>
      {children}
    </div>
  );
};

// PropTypes
MyComponent.propTypes = {
  title: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  children: PropTypes.node,
};

// Default props
MyComponent.defaultProps = {
  onClick: () => {},
};

export default MyComponent;
```

### Estilos con TailwindCSS

```jsx
// ✅ Bueno - Clases organizadas y legibles
<div className="
  flex items-center justify-between
  p-4 bg-white dark:bg-dark-800
  rounded-lg shadow-sm border border-dark-200 dark:border-dark-700
  hover:shadow-md transition-shadow duration-200
">
  {/* contenido */}
</div>

// ❌ Evitar - Clases muy largas en una línea
<div className="flex items-center justify-between p-4 bg-white dark:bg-dark-800 rounded-lg shadow-sm border border-dark-200 dark:border-dark-700 hover:shadow-md transition-shadow duration-200">
```

### Manejo de Estado

```jsx
// ✅ Usar custom hooks para lógica compleja
const usePortfolio = () => {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(false);

  const addToken = useCallback((token) => {
    setTokens(prev => [...prev, token]);
  }, []);

  return { tokens, loading, addToken };
};

// ✅ Usar Context para estado global
const PortfolioContext = createContext();
```

## 🔄 Flujo de Trabajo

### 1. Crear una Nueva Feature

```bash
# Crear rama para la feature
git checkout -b feature/gestion-tokens

# Hacer cambios y commits
git add .
git commit -m "feat: agregar gestión de tokens"

# Push y crear PR
git push origin feature/gestion-tokens
```

### 2. Estructura de Commits

```bash
feat: agregar gestión de tokens
fix: corregir cálculo de ROI
docs: actualizar README
style: mejorar diseño del sidebar
refactor: optimizar hooks de portafolio
test: agregar tests para PortfolioCard
chore: actualizar dependencias
```

### 3. Pull Request

**Template para PR:**

```markdown
## 📝 Descripción
Breve descripción de los cambios realizados.

## 🎯 Tipo de Cambio
- [ ] Bug fix
- [ ] Nueva feature
- [ ] Breaking change
- [ ] Documentación

## ✅ Checklist
- [ ] Código sigue las convenciones del proyecto
- [ ] Tests agregados/actualizados
- [ ] Documentación actualizada
- [ ] Build exitoso
- [ ] Linting sin errores

## 📸 Screenshots (si aplica)
```

## 🧪 Testing

### Estrategia de Testing

1. **Unit Tests**: Componentes individuales y funciones puras
2. **Integration Tests**: Features completas
3. **E2E Tests**: Flujos críticos del usuario

### Ejemplo de Test

```jsx
import { render, screen, fireEvent } from '@testing-library/react';
import PortfolioCard from '../PortfolioCard';

describe('PortfolioCard', () => {
  it('should render portfolio information correctly', () => {
    const mockPortfolio = {
      name: 'Mi Portafolio',
      value: 10000,
      tokens: 5
    };

    render(<PortfolioCard portfolio={mockPortfolio} />);

    expect(screen.getByText('Mi Portafolio')).toBeInTheDocument();
    expect(screen.getByText('$10,000')).toBeInTheDocument();
  });
});
```

## 🚀 Deployment

### Build de Producción

```bash
# Build optimizado
npm run build

# Preview del build
npm run preview
```

### Variables de Entorno de Producción

```env
VITE_API_URL=https://api.blockwise.com
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_DARK_MODE=true
```

## 📚 Recursos Útiles

- [React Documentation](https://reactjs.org/docs/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/guide/)
- [React Router Documentation](https://reactrouter.com/)

## 🤔 ¿Necesitas Ayuda?

- **Issues**: Crear un issue para bugs o features
- **Discussions**: Usar GitHub Discussions para preguntas
- **Documentación**: Revisar la documentación del proyecto

---

**¡Gracias por contribuir a BlockWise! 🚀**
