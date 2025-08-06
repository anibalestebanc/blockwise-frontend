import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import { 
  Home, 
  PieChart, 
  User, 
  Menu, 
  X,
  Moon,
  Sun
} from 'lucide-react';

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const navigation = [
    { name: 'Inicio', href: '/', icon: Home },
    { name: 'Portafolio', href: '/portfolio', icon: PieChart },
    { name: 'Perfil', href: '/profile', icon: User },
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      {/* Sidebar para móvil */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-dark-900/80" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 w-64 bg-white dark:bg-dark-800 shadow-xl">
          <div className="flex items-center justify-between p-4 border-b border-dark-200 dark:border-dark-700">
            <h1 className="text-xl font-bold text-primary-600">BlockWise</h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="p-4">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center px-3 py-2 text-dark-700 dark:text-dark-300 rounded-lg hover:bg-primary-50 dark:hover:bg-dark-700 hover:text-primary-600 dark:hover:text-white transition-colors"
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Sidebar para desktop */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-grow bg-white dark:bg-dark-800 border-r border-dark-200 dark:border-dark-700">
          <div className="flex items-center justify-between p-4 border-b border-dark-200 dark:border-dark-700">
            <h1 className="text-xl font-bold text-primary-600">BlockWise</h1>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-700"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
          <nav className="flex-1 p-4">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center px-3 py-2 text-dark-700 dark:text-dark-300 rounded-lg hover:bg-primary-50 dark:hover:bg-dark-700 hover:text-primary-600 dark:hover:text-white transition-colors"
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="lg:pl-64">
        {/* Header móvil */}
        <div className="sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-white dark:bg-dark-800 border-b border-dark-200 dark:border-dark-700 lg:hidden">
          <h1 className="text-lg font-bold text-primary-600">BlockWise</h1>
          <div className="flex items-center space-x-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-700"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-700"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Contenido de la página */}
        <main className="min-h-screen bg-dark-50 dark:bg-dark-900">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default App; 