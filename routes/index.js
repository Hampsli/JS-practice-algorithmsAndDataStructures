const express = require('express');
const router = express.Router();

// Import algorithm route modules
const setsRoutes = require('./algorithms/sets');
// TODO: Importar más módulos de rutas
// const arraysRoutes = require('./algorithms/arrays');
// const stringsRoutes = require('./algorithms/strings');

// Main API info endpoint
router.get('/', (req, res) => {
  res.json({
    message: 'Algorithms Practice API',
    version: '1.0.0',
    description: 'API para practicar algoritmos y estructuras de datos',
    availableCategories: [
      'sets',
      'arrays', // TODO: Implementar
      'strings', // TODO: Implementar
      'trees', // TODO: Implementar
      'graphs' // TODO: Implementar
    ]
  });
});

// List all available algorithms
router.get('/algorithms', (req, res) => {
  res.json({
    categories: {
      sets: [
        {
          name: 'disjoint',
          endpoint: 'POST /api/algorithms/sets/disjoint',
          description: 'Check if two sets are disjoint',
          complexity: 'O(n + m)',
          implemented: true
        }
        // TODO: Agregar más algoritmos de sets
      ],
      arrays: [
        // TODO: Implementar algoritmos de arrays
      ],
      strings: [
        // TODO: Implementar algoritmos de strings
      ]
    }
  });
});

// Mount algorithm routes
router.use('/algorithms/sets', setsRoutes);
// TODO: Montar más rutas
// router.use('/algorithms/arrays', arraysRoutes);
// router.use('/algorithms/strings', stringsRoutes);

module.exports = router;