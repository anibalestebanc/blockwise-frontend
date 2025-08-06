/**
 * Modelo de dominio para el portafolio de criptomonedas
 */

// Tipos de tokens
export const TOKEN_TYPES = {
  CRYPTO: 'crypto',
  STABLE_COIN: 'stable_coin',
  DEFI_TOKEN: 'defi_token',
};

// Estados del portafolio
export const PORTFOLIO_STATUS = {
  LOADING: 'loading',
  READY: 'ready',
  ERROR: 'error',
};

/**
 * Crea un nuevo token
 * @param {Object} tokenData - Datos del token
 * @returns {Object} Token creado
 */
export const createToken = (tokenData) => ({
  id: tokenData.id || crypto.randomUUID(),
  symbol: tokenData.symbol?.toUpperCase(),
  name: tokenData.name,
  amount: parseFloat(tokenData.amount) || 0,
  price: parseFloat(tokenData.price) || 0,
  type: tokenData.type || TOKEN_TYPES.CRYPTO,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

/**
 * Calcula el valor total de un token
 * @param {Object} token - Token a calcular
 * @returns {number} Valor total del token
 */
export const calculateTokenValue = (token) => {
  return token.amount * token.price;
};

/**
 * Calcula el valor total del portafolio
 * @param {Array} tokens - Lista de tokens
 * @returns {number} Valor total del portafolio
 */
export const calculatePortfolioValue = (tokens) => {
  return tokens.reduce((total, token) => {
    return total + calculateTokenValue(token);
  }, 0);
};

/**
 * Calcula la distribución del portafolio por tipo
 * @param {Array} tokens - Lista de tokens
 * @returns {Object} Distribución por tipo
 */
export const calculatePortfolioDistribution = (tokens) => {
  const totalValue = calculatePortfolioValue(tokens);
  
  return tokens.reduce((distribution, token) => {
    const tokenValue = calculateTokenValue(token);
    const percentage = totalValue > 0 ? (tokenValue / totalValue) * 100 : 0;
    
    if (!distribution[token.type]) {
      distribution[token.type] = {
        count: 0,
        value: 0,
        percentage: 0,
      };
    }
    
    distribution[token.type].count += 1;
    distribution[token.type].value += tokenValue;
    distribution[token.type].percentage += percentage;
    
    return distribution;
  }, {});
};

/**
 * Calcula métricas de rendimiento del portafolio
 * @param {Array} tokens - Lista de tokens
 * @param {Array} historicalData - Datos históricos (opcional)
 * @returns {Object} Métricas de rendimiento
 */
export const calculatePortfolioMetrics = (tokens, historicalData = []) => {
  const totalValue = calculatePortfolioValue(tokens);
  const distribution = calculatePortfolioDistribution(tokens);
  
  // Calcular diversificación (número de tokens únicos)
  const uniqueTokens = new Set(tokens.map(token => token.symbol)).size;
  const diversificationScore = Math.min(uniqueTokens / 10, 1) * 100; // Score de 0-100
  
  return {
    totalValue,
    tokenCount: tokens.length,
    uniqueTokens,
    diversificationScore,
    distribution,
    // TODO: Agregar más métricas cuando tengamos datos históricos
  };
};

/**
 * Valida si un token es válido
 * @param {Object} token - Token a validar
 * @returns {Object} Resultado de la validación
 */
export const validateToken = (token) => {
  const errors = [];
  
  if (!token.symbol) {
    errors.push('El símbolo del token es requerido');
  }
  
  if (!token.name) {
    errors.push('El nombre del token es requerido');
  }
  
  if (token.amount <= 0) {
    errors.push('La cantidad debe ser mayor a 0');
  }
  
  if (token.price < 0) {
    errors.push('El precio no puede ser negativo');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}; 