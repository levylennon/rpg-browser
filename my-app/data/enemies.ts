import { Enemy } from '@/types';

export const mockEnemies: Enemy[] = [
  {
    id: 'goblin',
    name: 'Goblin',
    level: 1,
    stats: {
      strength: 5,
      intelligence: 2,
      agility: 6,
      wisdom: 3,
      vitality: 20,
      chance: 4,
    },
    health: 20,
    maxHealth: 20,
    rewards: {
      experience: 10,
      gold: 5,
      loot: [
        { itemId: 'leather', chance: 0.5 },
        { itemId: 'wood', chance: 0.3 },
      ],
    },
  },
  {
    id: 'orc',
    name: 'Orc',
    level: 3,
    stats: {
      strength: 12,
      intelligence: 4,
      agility: 5,
      wisdom: 3,
      vitality: 40,
      chance: 3,
    },
    health: 40,
    maxHealth: 40,
    rewards: {
      experience: 25,
      gold: 15,
      loot: [
        { itemId: 'leather', chance: 0.7 },
        { itemId: 'iron-ore', chance: 0.4 },
      ],
    },
  },
  {
    id: 'skeleton',
    name: 'Esqueleto',
    level: 5,
    stats: {
      strength: 15,
      intelligence: 8,
      agility: 7,
      wisdom: 5,
      vitality: 60,
      chance: 5,
    },
    health: 60,
    maxHealth: 60,
    rewards: {
      experience: 50,
      gold: 30,
      loot: [
        { itemId: 'iron-ore', chance: 0.6 },
        { itemId: 'herb', chance: 0.3 },
      ],
    },
  },
  {
    id: 'troll',
    name: 'Troll',
    level: 8,
    stats: {
      strength: 25,
      intelligence: 6,
      agility: 4,
      wisdom: 4,
      vitality: 100,
      chance: 3,
    },
    health: 100,
    maxHealth: 100,
    rewards: {
      experience: 100,
      gold: 60,
      loot: [
        { itemId: 'leather', chance: 0.8 },
        { itemId: 'iron-ore', chance: 0.7 },
        { itemId: 'herb', chance: 0.5 },
      ],
    },
  },
];

export const getEnemyById = (id: string): Enemy | undefined => {
  return mockEnemies.find(enemy => enemy.id === id);
};

export const getEnemiesByLevel = (minLevel: number, maxLevel?: number): Enemy[] => {
  if (maxLevel) {
    return mockEnemies.filter(enemy => enemy.level >= minLevel && enemy.level <= maxLevel);
  }
  return mockEnemies.filter(enemy => enemy.level >= minLevel);
};

