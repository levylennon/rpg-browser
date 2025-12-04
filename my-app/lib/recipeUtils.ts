import { mockRecipes } from '@/data/recipes';
import { CraftRecipe } from '@/types';

/**
 * Get recipes that use a specific item as ingredient
 */
export const getRecipesUsingItem = (itemId: string): CraftRecipe[] => {
  return mockRecipes.filter(recipe =>
    recipe.ingredients.some(ing => ing.itemId === itemId)
  );
};

/**
 * Get recipes that result in a specific item
 */
export const getRecipesForItem = (itemId: string): CraftRecipe[] => {
  return mockRecipes.filter(recipe => recipe.resultItem.id === itemId);
};

