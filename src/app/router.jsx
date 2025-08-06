import { createBrowserRouter } from 'react-router-dom';
import App from './App';

// Páginas (se crearán después)
const HomePage = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-dark-900 dark:text-white">
      Bienvenido a BlockWise
    </h1>
    <p className="text-dark-600 dark:text-dark-400 mt-4">
      Tu plataforma inteligente para analizar portafolios cripto
    </p>
  </div>
);

const PortfolioPage = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-dark-900 dark:text-white">
      Mi Portafolio
    </h1>
    <p className="text-dark-600 dark:text-dark-400 mt-4">
      Gestiona y analiza tu portafolio de criptomonedas
    </p>
  </div>
);

const ProfilePage = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-dark-900 dark:text-white">
      Perfil de Usuario
    </h1>
    <p className="text-dark-600 dark:text-dark-400 mt-4">
      Configura tu perfil de riesgo y preferencias
    </p>
  </div>
);

// Configuración del router
export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'portfolio',
        element: <PortfolioPage />,
      },
      {
        path: 'profile',
        element: <ProfilePage />,
      },
    ],
  },
]);

export default router; 