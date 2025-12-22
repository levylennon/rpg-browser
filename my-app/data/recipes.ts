import { CraftRecipe } from '@/types';
import { loadAdminData, ADMIN_STORAGE_KEYS } from '@/lib/adminStorage';

export const defaultRecipes: CraftRecipe[] = [
  // Alchemist Recipes
  {
    id: 'recipe-potion-health',
    name: 'Poção de Vida',
    profession: 'alchemist',
    professionLevel: 1,
    resultItemId: 'potion-health',
    ingredients: [
      { itemId: 'herb', quantity: 2 },
    ],
    experience: 10,
    time: 5,
  },
  {
    id: 'recipe-potion-energy',
    name: 'Poção de Energia',
    profession: 'alchemist',
    professionLevel: 2,
    resultItemId: 'potion-energy',
    ingredients: [
      { itemId: 'herb', quantity: 3 },
    ],
    experience: 15,
    time: 5,
  },
  // Blacksmith Recipes
  {
    id: 'recipe-sword-iron',
    name: 'Espada de Ferro',
    profession: 'blacksmith',
    professionLevel: 5,
    resultItemId: 'sword-iron',
    ingredients: [
      { itemId: 'iron-ore', quantity: 5 },
      { itemId: 'wood', quantity: 2 },
    ],
    experience: 50,
    time: 30,
  },
  // Tailor Recipes
  {
    id: 'recipe-helmet-leather',
    name: 'Capacete de Couro',
    profession: 'tailor',
    professionLevel: 1,
    resultItemId: 'helmet-leather',
    ingredients: [
      { itemId: 'leather', quantity: 3 },
    ],
    experience: 15,
    time: 10,
  },
  {
    id: 'recipe-chestplate-leather',
    name: 'Peitoral de Couro',
    profession: 'tailor',
    professionLevel: 2,
    resultItemId: 'chestplate-leather',
    ingredients: [
      { itemId: 'leather', quantity: 5 },
    ],
    experience: 25,
    time: 15,
  },
  {
    id: 'recipe-leggings-leather',
    name: 'Calças de Couro',
    profession: 'tailor',
    professionLevel: 2,
    resultItemId: 'leggings-leather',
    ingredients: [
      { itemId: 'leather', quantity: 4 },
    ],
    experience: 20,
    time: 12,
  },
  {
    id: 'recipe-boots-leather',
    name: 'Botas de Couro',
    profession: 'tailor',
    professionLevel: 1,
    resultItemId: 'boots-leather',
    ingredients: [
      { itemId: 'leather', quantity: 2 },
    ],
    experience: 12,
    time: 8,
  },
  // Carpenter Recipes
  {
    id: 'recipe-sword-wood',
    name: 'Espada de Madeira',
    profession: 'carpenter',
    professionLevel: 1,
    resultItemId: 'sword-wood',
    ingredients: [
      { itemId: 'wood', quantity: 3 },
    ],
    experience: 10,
    time: 8,
  },
  {
    id: 'recipe-staff-wood',
    name: 'Cajado de Madeira',
    profession: 'carpenter',
    professionLevel: 1,
    resultItemId: 'staff-wood',
    ingredients: [
      { itemId: 'wood', quantity: 3 },
    ],
    experience: 10,
    time: 8,
  },
  {
    id: 'recipe-bow-wood',
    name: 'Arco de Madeira',
    profession: 'carpenter',
    professionLevel: 1,
    resultItemId: 'bow-wood',
    ingredients: [
      { itemId: 'wood', quantity: 4 },
    ],
    experience: 12,
    time: 10,
  },
];

// Carregar receitas da API ou usar padrão
export const getMockRecipes = async (): Promise<CraftRecipe[]> => {
  if (typeof window === 'undefined') return defaultRecipes;
  
  try {
    const response = await fetch('/api/recipes');
    if (response.ok) {
      const data = await response.json();
      return data.length > 0 ? data : defaultRecipes;
    }
  } catch (error) {
    console.warn('Erro ao buscar receitas da API, usando dados padrão:', error);
  }
  
  // Fallback para localStorage se API falhar
  return loadAdminData<CraftRecipe>(ADMIN_STORAGE_KEYS.RECIPES, defaultRecipes);
};

export const mockRecipes = defaultRecipes; // Para compatibilidade

// Cache de receitas
let recipesCache: CraftRecipe[] | null = null;

export const initRecipesCache = async () => {
  if (!recipesCache) {
    recipesCache = await getMockRecipes();
  }
  return recipesCache;
};

export const getRecipesByProfession = (profession: CraftRecipe['profession']): CraftRecipe[] => {
  const recipes = recipesCache || defaultRecipes;
  return recipes.filter(recipe => recipe.profession === profession);
};

export const getRecipeById = (id: string): CraftRecipe | undefined => {
  const recipes = recipesCache || defaultRecipes;
  return recipes.find(recipe => recipe.id === id);
};

