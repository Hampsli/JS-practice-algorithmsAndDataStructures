const express = require('express');
const router = express.Router();
const algorithmService = require('../../services/algorithmService');
const validationService = require('../../services/validationService');
const { formatResponse } = require('../../utils/responseFormatter');

/**
 * POST /api/algorithms/sets/disjoint
 * Verifica si dos conjuntos son disjuntos (no tienen elementos en común)
 * 
 * Caso de uso: Verificar si dos perfiles de competencias no tienen habilidades duplicadas
 * 
 * Body esperado:
 * {
 *   "set1": {
 *     "competence": "leadership",
 *     "abilities": [
 *       { "name": "clear instructions", "level": "on progress" },
 *       { "name": "team motivation", "level": "advanced" }
 *     ]
 *   },
 *   "set2": {
 *     "competence": "technical",
 *     "abilities": [
 *       { "name": "code review", "level": "intermediate" },
 *       { "name": "architecture design", "level": "beginner" }
 *     ]
 *   }
 * }
 */
router.post('/disjoint', async (req, res) => {
  try {
    const { set1, set2 } = req.body;
    
     const validationResult = validationService.validateDisjointSets(req.body);
    
    const startTime = Date.now();

    const result = algorithmService.checkDisjointSets(validationResult.value);
    
    const executionTime = Date.now() - startTime;
    
    const response = formatResponse({
      algorithm: 'Disjoint Sets Check',
      concept: 'Set Theory - Intersection',
      complexity: {
        time: 'O(n + m)', // n = elementos en set1, m = elementos en set2
        space: 'O(n)', // para almacenar el primer conjunto en HashSet
        description: 'Complejidad lineal usando HashSet para búsqueda rápida'
      },
      result: result,
      metadata: {
        executionTime: `${executionTime}ms`,
        inputSize: {
          set1: set1?.abilities?.length || 0,
          set2: set2?.abilities?.length || 0
        }
      }
    });
    
    res.status(200).json(response);
    
  } catch (error) {
    // TODO: Mejorar manejo de errores específicos
    console.error('Error in disjoint sets check:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing disjoint sets check',
      error: error.message
    });
  }
});

// TODO: Implementar más algoritmos de sets
/*
router.post('/union', (req, res) => {
  // Implementar unión de conjuntos
});

router.post('/intersection', (req, res) => {
  // Implementar intersección de conjuntos
});

router.post('/difference', (req, res) => {
  // Implementar diferencia de conjuntos
});
*/

module.exports = router;