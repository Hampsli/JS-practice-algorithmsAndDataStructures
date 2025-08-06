const Joi = require('joi');

const competencesSchema = Joi.object({
    set1: Joi.object({
    competence: Joi.string().required(),
    abilities: Joi.array().items(
      Joi.object({
        name: Joi.string().required(),
        level: Joi.string().valid('beginner', 'intermediate', 'advanced', 'on progress'),
        description: Joi.string().optional()
      })
    ).required()
  }).required(),
  
  set2: Joi.object({
    competence: Joi.string().required(), 
    abilities: Joi.array().items(
      Joi.object({
        name: Joi.string().required(),
        level: Joi.string().valid('beginner', 'intermediate', 'advanced', 'on progress'),
        description: Joi.string().optional()
      })
    ).required()
  }).required()
 })

class ValidationService{
      /**
   * Verifica que el input para conjuntos sea valido
   * @param {Object} conjuntos - conjuntos a validar del input
   * @returns {Object} Resultado del análisis
   */

    validateDisjointSets(conjuntos){
        return competencesSchema.validate(conjuntos);

    }
}
module.exports = new ValidationService();
