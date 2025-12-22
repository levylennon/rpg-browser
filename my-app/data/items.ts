import { Item, Rarity } from '@/types';
import { loadAdminData, ADMIN_STORAGE_KEYS } from '@/lib/adminStorage';


// Carregar itens da API ou usar padrão
export const getMockItems = async (): Promise<Item[]> => {
  if (typeof window === 'undefined') return [] as Item[];
  
  try {
    const response = await fetch('/api/items');
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.warn('Erro ao buscar itens da API, usando dados padrão:', error);
  }
  
  // Fallback para localStorage se API falhar
  return [] as Item[];
};

export const mockItems = [] as Item[]; // Para compatibilidade

// Cache de itens
let itemsCache: Item[] | null = null;

// Inicializar cache
export const initItemsCache = async () => {
  if (!itemsCache) {
    itemsCache = await getMockItems();
  }
  return itemsCache;
};

// Versão síncrona (usa cache)
export const getItemById = (id: string): Item | undefined => {
  return itemsCache?.find(item => item.id === id);
};

// Versão assíncrona (atualiza cache e retorna)
export const getItemByIdAsync = async (id: string): Promise<Item | undefined> => {
  const items = await getMockItems();
  itemsCache = items;
  return items.find(item => item.id === id);
};

export const getItemsByType = (type: Item['type']): Item[] => {
  const items = itemsCache || [] as Item[];
  return items.filter(item => item.type === type);
};

export const getItemsByRarity = (rarity: Rarity): Item[] => {
  const items = itemsCache || [] as Item[];
  return items.filter(item => item.rarity === rarity);
};

