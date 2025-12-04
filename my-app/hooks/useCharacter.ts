'use client';

import { useState, useEffect, useCallback } from 'react';
import { Character, Item, InventoryItem, Stats } from '@/types';
import { initialCharacter } from '@/data/initialCharacter';
import { getItemById } from '@/data/items';

export function useCharacter() {
  const [character, setCharacter] = useState<Character>(initialCharacter);

  // Carregar do localStorage ao montar
  useEffect(() => {
    const saved = localStorage.getItem('rpg-character');
    if (saved) {
      try {
        setCharacter(JSON.parse(saved));
      } catch (error) {
        console.error('Erro ao carregar personagem:', error);
      }
    }
  }, []);

  // Salvar no localStorage sempre que o personagem mudar
  useEffect(() => {
    localStorage.setItem('rpg-character', JSON.stringify(character));
  }, [character]);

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
      while (newExp >= expToNext) {
        newExp -= expToNext;
        newLevel += 1;
        expToNext = Math.floor(expToNext * 1.5);
      }

      return {
        ...prev,
        level: newLevel,
        experience: newExp,
        experienceToNext: expToNext,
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
      const expToNext = currentLevel * 50; // 50 exp por level

      if (newExp >= expToNext) {
        newExp = 0;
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
  };
}

