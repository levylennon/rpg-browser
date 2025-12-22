/**
 * Utilitários para gerenciar dados administrativos (mockados) no localStorage
 */

const ADMIN_STORAGE_KEYS = {
  ENEMIES: 'rpg-admin-enemies',
  ITEMS: 'rpg-admin-items',
  RECIPES: 'rpg-admin-recipes',
} as const;

/**
 * Carrega dados mockados do localStorage ou retorna os dados padrão
 */
export function loadAdminData<T>(key: string, defaultData: T[]): T[] {
  try {
    if (typeof window === 'undefined') return defaultData;
    const saved = localStorage.getItem(key);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    console.error(`Erro ao carregar dados administrativos (${key}):`, error);
  }
  return defaultData;
}

/**
 * Salva dados mockados no localStorage
 */
export function saveAdminData<T>(key: string, data: T[]): boolean {
  try {
    if (typeof window === 'undefined') return false;
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Erro ao salvar dados administrativos (${key}):`, error);
    return false;
  }
}

export { ADMIN_STORAGE_KEYS };

