/**
 * Utilitários para gerenciar localStorage de forma robusta
 */

const STORAGE_KEYS = {
  CHARACTER: 'rpg-character',
  INVENTORY: 'rpg-inventory',
} as const;

/**
 * Salva dados no localStorage com tratamento de erros
 */
export function saveToStorage<T>(key: string, data: T): boolean {
  try {
    if (typeof window === 'undefined') return false;
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Erro ao salvar no localStorage (${key}):`, error);
    return false;
  }
}

/**
 * Carrega dados do localStorage com tratamento de erros
 */
export function loadFromStorage<T>(key: string, defaultValue: T | null = null): T | null {
  try {
    if (typeof window === 'undefined') return defaultValue;
    const item = localStorage.getItem(key);
    if (!item) return defaultValue;
    return JSON.parse(item) as T;
  } catch (error) {
    console.error(`Erro ao carregar do localStorage (${key}):`, error);
    return defaultValue;
  }
}

/**
 * Remove dados do localStorage
 */
export function removeFromStorage(key: string): void {
  try {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Erro ao remover do localStorage (${key}):`, error);
  }
}

/**
 * Limpa todo o localStorage do jogo
 */
export function clearGameStorage(): void {
  Object.values(STORAGE_KEYS).forEach(key => {
    removeFromStorage(key);
  });
}

export { STORAGE_KEYS };

