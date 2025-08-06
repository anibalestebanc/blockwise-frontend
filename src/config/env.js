// Configuración de variables de entorno
export const config = {
  // API
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  
  // App
  APP_NAME: 'BlockWise',
  APP_VERSION: '1.0.0',
  
  // Features
  ENABLE_DARK_MODE: true,
  ENABLE_ANALYTICS: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
  
  // Development
  IS_DEVELOPMENT: import.meta.env.DEV,
  IS_PRODUCTION: import.meta.env.PROD,
};

// Validación de configuración requerida
export const validateConfig = () => {
  const requiredVars = ['API_URL'];
  const missing = requiredVars.filter(varName => !config[varName]);
  
  if (missing.length > 0) {
    console.warn('Missing required environment variables:', missing);
  }
};

export default config; 