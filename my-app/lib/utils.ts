import { Stats } from '@/types';

/**
 * Calcula o total de stats de um objeto Stats
 */
export const calculateTotalStats = (stats: Stats): number => {
  return Object.values(stats).reduce((sum, stat) => sum + stat, 0);
};

/**
 * Calcula o dano baseado nos stats
 */
export const calculateDamage = (attackerStats: Stats, defenderStats: Stats): number => {
  const attackPower = attackerStats.strength + attackerStats.intelligence;
  const defense = defenderStats.vitality + (defenderStats.wisdom * 0.5);
  const damage = Math.max(1, Math.floor(attackPower - (defense * 0.3)));
  return damage;
};

/**
 * Calcula a chance de acerto crítico
 */
export const calculateCriticalChance = (stats: Stats): number => {
  return Math.min(50, stats.chance * 2 + stats.agility * 0.5);
};

/**
 * Aplica dano crítico
 */
export const applyCriticalDamage = (baseDamage: number, critical: boolean): number => {
  return critical ? Math.floor(baseDamage * 1.5) : baseDamage;
};

/**
 * Formata número com separador de milhar
 */
export const formatNumber = (num: number): string => {
  return num.toLocaleString('pt-BR');
};

/**
 * Formata tempo em segundos para formato legível
 */
export const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${secs}s`;
  }
  if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  }
  return `${secs}s`;
};

/**
 * Gera um ID único
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Classe CSS para raridade
 */
export const getRarityColor = (rarity: string): string => {
  const colors: Record<string, string> = {
    common: 'text-gray-600 border-gray-300',
    uncommon: 'text-green-600 border-green-300',
    rare: 'text-blue-600 border-blue-300',
    epic: 'text-purple-600 border-purple-300',
    legendary: 'text-yellow-600 border-yellow-300',
  };
  return colors[rarity] || colors.common;
};

/**
 * Classe CSS para background de raridade
 */
export const getRarityBgColor = (rarity: string): string => {
  const colors: Record<string, string> = {
    common: 'bg-gray-50 border-gray-300',
    uncommon: 'bg-green-50 border-green-300',
    rare: 'bg-blue-50 border-blue-300',
    epic: 'bg-purple-50 border-purple-300',
    legendary: 'bg-yellow-50 border-yellow-300',
  };
  return colors[rarity] || colors.common;
};

