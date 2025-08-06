# JS-practice-algorithmsAndDataStructures
A small repo with a usecase for my current development sys but only using concepts to learn algortihms and data structures

# Algorithms Practice API

API para practicar algoritmos y estructuras de datos con casos de uso reales.

## 🚀 Inicio Rápido

```bash
npm install
npm run dev
```

## 📋 Endpoints Disponibles

### Sets (Conjuntos)
- `POST /api/algorithms/sets/disjoint` - Verificar si dos conjuntos son disjuntos

### TODO: Implementar
- Arrays
- Strings  
- Trees
- Graphs

## 🧪 Testing

```bash
npm test
npm run test:watch
```

## 📖 Cómo Agregar un Nuevo Algoritmo

1. Crear ruta en `routes/algorithms/[categoria].js`
2. Implementar lógica en `services/algorithmService.js`
3. Agregar tests en `tests/[categoria].test.js`
4. Actualizar documentación

## 📊 Formato de Respuesta

Todas las respuestas siguen este formato estándar:

```json
{
  "success": true,
  "algorithm": "Nombre del Algoritmo",
  "concept": "Concepto de CS relacionado",
  "complexity": {
    "time": "O(notation)",
    "space": "O(notation)",
    "description": "Explicación de la complejidad"
  },
  "result": { /* resultado específico */ },
  "metadata": {
    "timestamp": "ISO string",
    "executionTime": "Xms"
  }
}
```