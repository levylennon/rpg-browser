'use client';

import { useState, useEffect, useCallback } from 'react';
import { Character, Item, Stats } from '@/types';
import { initialCharacter } from '@/data/initialCharacter';
import { getItemById } from '@/data/items';
import { saveToStorage, loadFromStorage, STORAGE_KEYS } from '@/lib/storage';

// Tipos para salvar no localStorage (apenas IDs dos itens)
interface CharacterStorage {
  id: string;
  name: string;
  level: number;
  experience: number;
  experienceToNext: number;
  stats: Stats;
  health: number;
  maxHealth: number;
  energy: number;
  maxEnergy: number;
  class: Character['class'];
  equippedItems: Record<string, string | undefined>; // IDs dos itens
  professionLevels: Record<string, number>;
  professionExperience: Record<string, number>;
  gold?: number;
}

// Converter Character para formato de storage
function characterToStorage(character: Character): CharacterStorage {
  const equippedItems: Record<string, string | undefined> = {};
  Object.entries(character.equippedItems).forEach(([slot, item]) => {
    equippedItems[slot] = item?.id;
  });

  return {
    id: character.id,
    name: character.name,
    level: character.level,
    experience: character.experience,
    experienceToNext: character.experienceToNext,
    stats: character.stats,
    health: character.health,
    maxHealth: character.maxHealth,
    energy: character.energy,
    maxEnergy: character.maxEnergy,
    class: character.class,
    equippedItems,
    professionLevels: character.professionLevels,
    professionExperience: character.professionExperience,
    gold: character.gold,
  };
}

// Converter storage para Character
function storageToCharacter(storage: CharacterStorage): Character {
  const equippedItems: Character['equippedItems'] = {};
  Object.entries(storage.equippedItems).forEach(([slot, itemId]) => {
    if (itemId) {
      const item = getItemById(itemId);
      if (item) {
        equippedItems[slot as keyof Character['equippedItems']] = item;
      }
    }
  });

  return {
    id: storage.id,
    name: storage.name,
    level: storage.level,
    experience: storage.experience,
    experienceToNext: storage.experienceToNext,
    stats: storage.stats,
    health: storage.health,
    maxHealth: storage.maxHealth,
    energy: storage.energy,
    maxEnergy: storage.maxEnergy,
    class: storage.class,
    equippedItems,
    professionLevels: storage.professionLevels as Character['professionLevels'],
    professionExperience: storage.professionExperience as Character['professionExperience'],
    gold: storage.gold,
  };
}

export function useCharacter() {
  const [character, setCharacter] = useState<Character>(initialCharacter);
  const [isInitialized, setIsInitialized] = useState(false);

  // Carregar do localStorage ao montar
  useEffect(() => {
    if (isInitialized) return;

    const saved = loadFromStorage<CharacterStorage>(STORAGE_KEYS.CHARACTER);
    if (saved) {
      try {
        const loadedCharacter = storageToCharacter(saved);
        setCharacter(loadedCharacter);
      } catch (error) {
        console.error('Erro ao carregar personagem:', error);
        // Usar personagem inicial se houver erro
        setCharacter(initialCharacter);
      }
    }
    setIsInitialized(true);
  }, [isInitialized]);

  // Salvar no localStorage sempre que o personagem mudar
  useEffect(() => {
    if (!isInitialized) return;
    
    const storageData = characterToStorage(character);
    saveToStorage(STORAGE_KEYS.CHARACTER, storageData);
  }, [character, isInitialized]);

  // Calcular stats totais (base + equipamentos)
  const getTotalStats = useCallback((): Stats => {
    const baseStats = { ...character.stats };
    const equippedItems = Object.values(character.equippedItems).filter(Boolean) as Item[];

    equippedItems.forEach(item => {
      if (item.stats) {
        Object.entries(item.stats).forEach(([stat, value]) => {
          baseStats[stat as keyof Stats] += value;
        });
      }
    });

    return baseStats;
  }, [character]);

  // Adicionar experiência
  const addExperience = useCallback((amount: number) => {
    setCharacter(prev => {
      let newExp = prev.experience + amount;
      let newLevel = prev.level;
      let expToNext = prev.experienceToNext;

      // Verificar level up
      let updatedStats = { ...prev.stats };
      let updatedMaxHealth = prev.maxHealth;
      let updatedMaxEnergy = prev.maxEnergy;
      let updatedHealth = prev.health;
      let updatedEnergy = prev.energy;

      while (newExp >= expToNext) {
        newExp -= expToNext;
        newLevel += 1;
        expToNext = Math.floor(expToNext * 1.5);
        
        // Aumentar stats base ao subir de nível
        const statIncrease = 2;
        updatedStats = {
          strength: updatedStats.strength + statIncrease,
          intelligence: updatedStats.intelligence + statIncrease,
          agility: updatedStats.agility + statIncrease,
          wisdom: updatedStats.wisdom + statIncrease,
          vitality: updatedStats.vitality + statIncrease,
          chance: updatedStats.chance + statIncrease,
        };
        
        // Aumentar vida e energia máximas
        updatedMaxHealth += 10;
        updatedMaxEnergy += 5;
        updatedHealth = updatedMaxHealth; // Restaurar vida ao subir de nível
        updatedEnergy = updatedMaxEnergy; // Restaurar energia ao subir de nível
      }

      return {
        ...prev,
        level: newLevel,
        experience: newExp,
        experienceToNext: expToNext,
        stats: updatedStats,
        maxHealth: updatedMaxHealth,
        maxEnergy: updatedMaxEnergy,
        health: updatedHealth,
        energy: updatedEnergy,
      };
    });
  }, []);

  // Adicionar experiência de profissão
  const addProfessionExperience = useCallback((profession: string, amount: number) => {
    setCharacter(prev => {
      const currentExp = prev.professionExperience[profession as keyof typeof prev.professionExperience] || 0;
      const currentLevel = prev.professionLevels[profession as keyof typeof prev.professionLevels] || 1;
      
      let newExp = currentExp + amount;
      let newLevel = currentLevel;

      // Verificar level up de profissão
      while (true) {
        const expToNext = newLevel * 50; // 50 exp por level
        if (newExp < expToNext) break;
        
        newExp -= expToNext;
        newLevel += 1;
      }

      return {
        ...prev,
        professionLevels: {
          ...prev.professionLevels,
          [profession]: newLevel,
        },
        professionExperience: {
          ...prev.professionExperience,
          [profession]: newExp,
        },
      };
    });
  }, []);

  // Equipar item
  const equipItem = useCallback((item: Item) => {
    if (item.type === 'weapon' || item.type === 'helmet' || item.type === 'chestplate' || 
        item.type === 'leggings' || item.type === 'boots' || item.type === 'ring' || 
        item.type === 'amulet' || item.type === 'shield') {
      setCharacter(prev => ({
        ...prev,
        equippedItems: {
          ...prev.equippedItems,
          [item.type]: item,
        },
      }));
    }
  }, []);

  // Desequipar item
  const unequipItem = useCallback((slot: keyof Character['equippedItems']) => {
    setCharacter(prev => ({
      ...prev,
      equippedItems: {
        ...prev.equippedItems,
        [slot]: undefined,
      },
    }));
  }, []);

  // Usar consumível
  const useConsumable = useCallback((item: Item) => {
    if (item.type === 'consumable') {
      setCharacter(prev => {
        if (item.id === 'potion-health') {
          return {
            ...prev,
            health: Math.min(prev.maxHealth, prev.health + 50),
          };
        }
        if (item.id === 'potion-energy') {
          return {
            ...prev,
            energy: Math.min(prev.maxEnergy, prev.energy + 30),
          };
        }
        return prev;
      });
    }
  }, []);

  // Receber dano
  const takeDamage = useCallback((amount: number) => {
    setCharacter(prev => ({
      ...prev,
      health: Math.max(0, prev.health - amount),
    }));
  }, []);

  // Restaurar vida
  const heal = useCallback((amount: number) => {
    setCharacter(prev => ({
      ...prev,
      health: Math.min(prev.maxHealth, prev.health + amount),
    }));
  }, []);

  // Restaurar energia
  const restoreEnergy = useCallback((amount: number) => {
    setCharacter(prev => ({
      ...prev,
      energy: Math.min(prev.maxEnergy, prev.energy + amount),
    }));
  }, []);

  // Adicionar moedas
  const addGold = useCallback((amount: number) => {
    setCharacter(prev => ({
      ...prev,
      gold: (prev.gold || 0) + amount,
    }));
  }, []);

  // Remover moedas
  const removeGold = useCallback((amount: number) => {
    setCharacter(prev => ({
      ...prev,
      gold: Math.max(0, (prev.gold || 0) - amount),
    }));
  }, []);

  return {
    character,
    setCharacter,
    getTotalStats,
    addExperience,
    addProfessionExperience,
    equipItem,
    unequipItem,
    useConsumable,
    takeDamage,
    heal,
    restoreEnergy,
    addGold,
    removeGold,
  };
}
