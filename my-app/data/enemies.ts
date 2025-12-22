import { Enemy } from '@/types';
import { loadAdminData, ADMIN_STORAGE_KEYS } from '@/lib/adminStorage';


// Carregar monstros da API ou usar padrão
export const getMockEnemies = async (): Promise<Enemy[]> => {
  if (typeof window === 'undefined') return [] as Enemy[];
  
  try {
    const response = await fetch('/api/enemies');
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.warn('Erro ao buscar monstros da API, usando dados padrão:', error);
  }
  
  // Fallback para localStorage se API falhar
  return [] as Enemy[];
};

export const mockEnemies = [] as Enemy[]; // Para compatibilidade

// Cache de monstros
let enemiesCache: Enemy[] | null = null;

export const initEnemiesCache = async () => {
  if (!enemiesCache) {
    enemiesCache = await getMockEnemies();
  }
  return enemiesCache;
};

export const getEnemyById = (id: string): Enemy | undefined => {
  const enemies = enemiesCache || [] as Enemy[];
  return enemies.find(enemy => enemy.id === id);
};

export const getEnemiesByLevel = (minLevel: number, maxLevel?: number): Enemy[] => {
  const enemies = enemiesCache || [] as Enemy[];
  if (maxLevel) {
    return enemies.filter(enemy => enemy.level >= minLevel && enemy.level <= maxLevel);
  }
  return enemies.filter(enemy => enemy.level >= minLevel);
};

