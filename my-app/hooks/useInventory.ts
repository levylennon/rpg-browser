'use client';

import { useState, useEffect, useCallback } from 'react';
import { Inventory, InventoryItem, Item } from '@/types';
import { getItemById } from '@/data/items';
import { saveToStorage, loadFromStorage, STORAGE_KEYS } from '@/lib/storage';

const initialInventory: Inventory = {
  items: [],
  maxSlots: 30,
};

// Tipo para salvar no localStorage (apenas IDs)
interface InventoryItemStorage {
  itemId: string;
  quantity: number;
}

interface InventoryStorage {
  items: InventoryItemStorage[];
  maxSlots: number;
}

// Converter Inventory para formato de storage
function inventoryToStorage(inventory: Inventory): InventoryStorage {
  return {
    items: inventory.items.map(invItem => ({
      itemId: invItem.item.id,
      quantity: invItem.quantity,
    })),
    maxSlots: inventory.maxSlots,
  };
}

// Converter storage para Inventory
function storageToInventory(storage: InventoryStorage): Inventory {
  const items: InventoryItem[] = [];
  
  storage.items.forEach(({ itemId, quantity }) => {
    const item = getItemById(itemId);
    if (item) {
      items.push({ item, quantity });
    } else {
      console.warn(`Item não encontrado: ${itemId}`);
    }
  });

  return {
    items,
    maxSlots: storage.maxSlots,
  };
}

export function useInventory() {
  const [inventory, setInventory] = useState<Inventory>(initialInventory);
  const [isInitialized, setIsInitialized] = useState(false);

  // Inicializar itens básicos
  const initializeStarterItems = useCallback(() => {
    const starterItems = [
      { itemId: 'wood', quantity: 10 },
      { itemId: 'leather', quantity: 5 },
      { itemId: 'herb', quantity: 8 },
      { itemId: 'potion-health', quantity: 3 },
    ];

    const newItems: InventoryItem[] = [];
    starterItems.forEach(({ itemId, quantity }) => {
      const item = getItemById(itemId);
      if (item) {
        newItems.push({ item, quantity });
      }
    });

    setInventory(prev => ({
      ...prev,
      items: newItems,
    }));
  }, []);

  // Carregar do localStorage ao montar
  useEffect(() => {
    if (isInitialized) return;

    const saved = loadFromStorage<InventoryStorage>(STORAGE_KEYS.INVENTORY);
    if (saved) {
      try {
        const loadedInventory = storageToInventory(saved);
        // Só usar dados salvos se tiver itens válidos
        if (loadedInventory.items.length > 0) {
          setInventory(loadedInventory);
        } else {
          initializeStarterItems();
        }
      } catch (error) {
        console.error('Erro ao carregar inventário:', error);
        initializeStarterItems();
      }
    } else {
      // Primeira vez - inicializar com itens básicos
      initializeStarterItems();
    }
    setIsInitialized(true);
  }, [isInitialized, initializeStarterItems]);

  // Salvar no localStorage sempre que o inventário mudar
  useEffect(() => {
    if (!isInitialized) return;
    
    const storageData = inventoryToStorage(inventory);
    saveToStorage(STORAGE_KEYS.INVENTORY, storageData);
  }, [inventory, isInitialized]);

  // Adicionar item ao inventário
  const addItem = useCallback((item: Item, quantity: number = 1) => {
    setInventory(prev => {
      const items = [...prev.items];

      if (item.stackable) {
        const existingIndex = items.findIndex(invItem => invItem.item.id === item.id);
        
        if (existingIndex >= 0) {
          const existing = items[existingIndex];
          const maxStack = item.maxStack || 999;
          const newQuantity = Math.min(maxStack, existing.quantity + quantity);
          const remaining = Math.max(0, existing.quantity + quantity - maxStack);

          items[existingIndex] = {
            ...existing,
            quantity: newQuantity,
          };

          // Se ainda sobrar quantidade, criar novo slot
          if (remaining > 0 && items.length < prev.maxSlots) {
            items.push({
              item,
              quantity: remaining,
            });
          }

          return { ...prev, items };
        }
      }

      // Item não stackable ou não existe no inventário
      if (items.length < prev.maxSlots) {
        items.push({ item, quantity });
      }

      return { ...prev, items };
    });
  }, []);

  // Remover item do inventário
  const removeItem = useCallback((itemId: string, quantity: number = 1) => {
    setInventory(prev => {
      const items = [...prev.items];
      let remaining = quantity;

      for (let i = items.length - 1; i >= 0 && remaining > 0; i--) {
        if (items[i].item.id === itemId) {
          if (items[i].quantity <= remaining) {
            remaining -= items[i].quantity;
            items.splice(i, 1);
          } else {
            items[i].quantity -= remaining;
            remaining = 0;
          }
        }
      }

      return { ...prev, items };
    });
  }, []);

  // Verificar se tem item suficiente
  const hasItem = useCallback((itemId: string, quantity: number = 1): boolean => {
    const total = inventory.items
      .filter(invItem => invItem.item.id === itemId)
      .reduce((sum, invItem) => sum + invItem.quantity, 0);
    return total >= quantity;
  }, [inventory]);

  // Obter quantidade de um item
  const getItemQuantity = useCallback((itemId: string): number => {
    return inventory.items
      .filter(invItem => invItem.item.id === itemId)
      .reduce((sum, invItem) => sum + invItem.quantity, 0);
  }, [inventory]);

  // Limpar inventário
  const clearInventory = useCallback(() => {
    setInventory(initialInventory);
  }, []);

  return {
    inventory,
    addItem,
    removeItem,
    hasItem,
    getItemQuantity,
    clearInventory,
  };
}
