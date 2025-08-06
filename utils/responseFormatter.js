/**
 * Formatea la respuesta estándar para todos los endpoints de algoritmos
 * @param {Object} data - Datos del resultado del algoritmo
 * @returns {Object} Respuesta formateada
 */
function formatResponse(data) {
  return {
    success: true,
    algorithm: data.algorithm,
    concept: data.concept,
    complexity: data.complexity,
    result: data.result,
    metadata: {
      timestamp: new Date().toISOString(),
      ...data.metadata
    }
  };
}

/**
 * Formatea respuesta de error
 * @param {string} message - Mensaje de error
 * @param {Object} details - Detalles adicionales del error
 * @returns {Object} Respuesta de error formateada
 */
function formatError(message, details = {}) {
  return {
    success: false,
    message,
    error: details,
    timestamp: new Date().toISOString()
  };
}

module.exports = {
  formatResponse,
  formatError
};