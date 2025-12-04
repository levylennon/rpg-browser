import { Character } from '@/types';

export const initialCharacter: Character = {
  id: 'player-1',
  name: 'Aventureiro',
  level: 1,
  experience: 0,
  experienceToNext: 100,
  stats: {
    strength: 10,
    intelligence: 10,
    agility: 10,
    wisdom: 10,
    vitality: 10,
    chance: 10,
  },
  health: 100,
  maxHealth: 100,
  energy: 50,
  maxEnergy: 50,
  class: 'warrior',
  equippedItems: {},
  professionLevels: {
    alchemist: 1,
    blacksmith: 1,
    jeweler: 1,
    tailor: 1,
    carpenter: 1,
    farmer: 1,
  },
  professionExperience: {
    alchemist: 0,
    blacksmith: 0,
    jeweler: 0,
    tailor: 0,
    carpenter: 0,
    farmer: 0,
  },
  gold: 1000, // Moedas iniciais
};

