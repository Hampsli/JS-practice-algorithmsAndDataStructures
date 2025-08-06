class AlgorithmService {
  
  /**
   * Verifica si dos conjuntos de competencias son disjuntos
   * @param {Object} sets - conjunto a verificar
   * @returns {Object} Resultado del análisis
   */
  checkDisjointSets(sets) {
   
    const { set1, set2 } = sets;
    console.log('Checking disjoint sets:', set1, set2);

    //Una vez validados los conjuntos, se necesita revisar que sean distintos y si son, extraer lo distinto que se presentan, 
    //como existen diferentes niveles de estructura,: competencia, y las habilidades, se debe revisar distintos casos, por ejemplo:
    //2.si las cometencias son iguales pero los niveles de habilidades son disntintos

    //Evaluamos abilitiesSet1 
    const abilitiesSet1 = new Set(set1.abilities.map(abilities => abilities.name));


    /*
    Algoritmo sugerido:
    1. Extraer nombres de habilidades de set1 y crear un HashSet
    2. Iterar sobre habilidades de set2 y verificar si existe en HashSet
    3. Si encuentra alguna coincidencia, no son disjuntos
    4. Retornar resultado con detalles de intersección si existe
  
    */
    
    return {
      areDisjoint: false,
      commonElements: [],
      analysis: "TODO: Implementar algoritmo"
    };
  }
  
}

module.exports = new AlgorithmService();
