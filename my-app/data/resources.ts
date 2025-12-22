import { Resource } from '@/types';

export const defaultResources: Resource[] = [
  {
    id: 'wood',
    name: 'Madeira',
    description: 'Madeira básica para crafting',
    level: 1,
    sellPrice: 1,
    buyPrice: 5,
    image: '',
  },
  {
    id: 'leather',
    name: 'Couro',
    description: 'Couro de animais',
    level: 1,
    sellPrice: 2,
    buyPrice: 10,
    image: '',
  },
  {
    id: 'iron-ore',
    name: 'Minério de Ferro',
    description: 'Minério de ferro bruto',
    level: 5,
    sellPrice: 5,
    buyPrice: 25,
    image: '',
  },
  {
    id: 'herb',
    name: 'Erva',
    description: 'Erva medicinal',
    level: 1,
    sellPrice: 1,
    buyPrice: 5,
    image: '',
  },
  {
    id: 'stone',
    name: 'Pedra',
    description: 'Pedra comum',
    level: 1,
    sellPrice: 1,
    buyPrice: 3,
    image: '',
  },
];

// Carregar recursos da API ou usar padrão
export const getMockResources = async (): Promise<Resource[]> => {
  if (typeof window === 'undefined') return defaultResources;
  
  try {
    const response = await fetch('/api/resources');
    if (response.ok) {
      const data = await response.json();
      return data.length > 0 ? data : defaultResources;
    }
  } catch (error) {
    console.warn('Erro ao buscar recursos da API, usando dados padrão:', error);
  }
  
  return defaultResources;
};

// Cache de recursos
let resourcesCache: Resource[] | null = null;

export const initResourcesCache = async (): Promise<Resource[]> => {
  if (!resourcesCache) {
    resourcesCache = await getMockResources();
  }
  return resourcesCache;
};

export const getResourceById = (id: string): Resource | undefined => {
  return resourcesCache?.find(resource => resource.id === id);
};

export const getResourceByIdAsync = async (id: string): Promise<Resource | undefined> => {
  if (!resourcesCache) await initResourcesCache();
  return resourcesCache?.find(resource => resource.id === id);
};

