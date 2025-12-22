import { defaultRecipes, getRecipesByProfession } from '@/data/recipes';
import { CraftRecipe } from '@/types';

// Cache de receitas para uso síncrono
let recipesCache: CraftRecipe[] | null = null;

export const initRecipesCacheForUtils = async () => {
  if (!recipesCache) {
    const { initRecipesCache } = await import('@/data/recipes');
    recipesCache = await initRecipesCache();
  }
  return recipesCache;
};

/**
 * Get recipes that use a specific item as ingredient
 */
export const getRecipesUsingItem = (itemId: string): CraftRecipe[] => {
  const recipes = recipesCache || defaultRecipes;
  return recipes.filter(recipe =>
    recipe.ingredients.some(ing => ing.itemId === itemId)
  );
};

/**
 * Get recipes that result in a specific item
 */
export const getRecipesForItem = (itemId: string): CraftRecipe[] => {
  const recipes = recipesCache || defaultRecipes;
  return recipes.filter(recipe => recipe.resultItemId === itemId || (recipe as any).resultItem?.id === itemId);
};

