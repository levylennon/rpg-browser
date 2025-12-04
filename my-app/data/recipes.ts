import { CraftRecipe } from '@/types';
import { getItemById } from './items';

export const mockRecipes: CraftRecipe[] = [
  // Alchemist Recipes
  {
    id: 'recipe-potion-health',
    name: 'Poção de Vida',
    profession: 'alchemist',
    professionLevel: 1,
    resultItem: getItemById('potion-health')!,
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
    resultItem: getItemById('potion-energy')!,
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
    resultItem: getItemById('sword-iron')!,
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
    resultItem: getItemById('helmet-leather')!,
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
    resultItem: getItemById('chestplate-leather')!,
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
    resultItem: getItemById('leggings-leather')!,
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
    resultItem: getItemById('boots-leather')!,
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
    resultItem: getItemById('sword-wood')!,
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
    resultItem: getItemById('staff-wood')!,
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
    resultItem: getItemById('bow-wood')!,
    ingredients: [
      { itemId: 'wood', quantity: 4 },
    ],
    experience: 12,
    time: 10,
  },
];

export const getRecipesByProfession = (profession: CraftRecipe['profession']): CraftRecipe[] => {
  return mockRecipes.filter(recipe => recipe.profession === profession);
};

export const getRecipeById = (id: string): CraftRecipe | undefined => {
  return mockRecipes.find(recipe => recipe.id === id);
};

