
// src/services/AIService.ts

import { RECIPES, Recipe } from '../data/recipes';

// --- Configuración Central del Backend ---
// CUANDO TENGAS TU BACKEND, SOLO CAMBIA ESTA LÍNEA
const API_BASE_URL = 'http://TU_FUTURO_SERVIDOR_DE_IA.com/api';

// --- Definición de la Lógica de la IA ---

/**
 * Analiza una imagen para identificar ingredientes.
 * EN UN FUTURO: Esta función enviará la imagen al backend.
 * POR AHORA: Devuelve una respuesta simulada después de un retraso.
 * @param imageUri La URI de la foto tomada.
 * @returns Una promesa que resuelve con el ingrediente identificado y una receta sugerida.
 */
export const analyzeImage = (imageUri: string): Promise<{ ingredient: string; suggestion: Recipe }> => {
  console.log(`Enviando imagen ${imageUri} a ${API_BASE_URL}/analyze`);
  
  return new Promise(resolve => {
    setTimeout(() => {
      // Simulación de la respuesta del backend
      const MOCK_RESPONSE = {
        ingredient: 'Plátano Verde',
        suggestionId: 'mangu-2',
      };
      
      const suggestedRecipe = RECIPES.find(r => r.id === MOCK_RESPONSE.suggestionId);
      
      resolve({
        ingredient: MOCK_RESPONSE.ingredient,
        suggestion: suggestedRecipe!,
      });
    }, 2000);
  });
};

/**
 * Envía una consulta de texto al chat de IA.
 * EN UN FUTURO: Esta función enviará el texto al backend.
 * POR AHORA: Devuelve una respuesta simulada buscando en los datos locales.
 * @param query El texto del usuario.
 * @returns Una promesa que resuelve con la respuesta de la IA y las recetas encontradas.
 */
export const queryChat = (query: string): Promise<{ responseText: string; results: Recipe[] }> => {
  console.log(`Enviando consulta "${query}" a ${API_BASE_URL}/chat`);

  return new Promise(resolve => {
    setTimeout(() => {
      // Simulación de la lógica de búsqueda del backend
      const keywords = query.toLowerCase().split(' ').filter(word => word.length > 2);
      let results: Recipe[] = [];
      let responseText = 'Lo siento, no pude encontrar nada. Intenta con otros ingredientes.';

      if (keywords.length > 0) {
        const foundRecipes = RECIPES.filter(recipe => {
          const recipeText = [
            recipe.title.toLowerCase(),
            recipe.description.toLowerCase(),
            ...recipe.ingredients.map(i => i.toLowerCase())
          ].join(' ');
          return keywords.every(keyword => recipeText.includes(keyword));
        });

        if (foundRecipes.length > 0) {
          results = foundRecipes;
          responseText = `¡Claro! Encontré ${results.length} receta(s) para ti:`;
        }
      }
      
      resolve({ responseText, results });
    }, 1000);
  });
};
