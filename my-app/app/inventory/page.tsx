'use client';

import React, { useState, useMemo } from 'react';
import { useInventory } from '@/hooks/useInventory';
import { Card } from '@/components/layouts/Card';
import { Modal } from '@/components/layouts/Modal';
import { Button } from '@/components/layouts/Button';
import { useCharacter } from '@/hooks/useCharacter';
import { InventoryItem, Item } from '@/types';
import { InventorySlot } from '@/components/layouts/InventorySlot';
import { getRecipesUsingItem, initRecipesCacheForUtils } from '@/lib/recipeUtils';
import { mockRecipes } from '@/data/recipes';
import { getItemById } from '@/data/items';
import { formatTime } from '@/lib/utils';

type Category = 'items' | 'consumables' | 'resources';

export default function InventoryPage() {
  const { inventory, removeItem } = useInventory();
  const { character, equipItem, useConsumable } = useCharacter();
  const [activeCategory, setActiveCategory] = useState<Category>('items');
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isRecipesModalOpen, setIsRecipesModalOpen] = useState(false);
  const [recipesToShow, setRecipesToShow] = useState<any[]>([]);

  // Categorize items
  const categorizedItems = useMemo(() => {
    const items: InventoryItem[] = [];
    const consumables: InventoryItem[] = [];
    const resources: InventoryItem[] = [];

    inventory.items.forEach((invItem) => {
      if (invItem.item.type === 'consumable') {
        consumables.push(invItem);
      } else if (invItem.item.type === 'resource') {
        resources.push(invItem);
      } else {
        items.push(invItem);
      }
    });

    return { items, consumables, resources };
  }, [inventory.items]);

  const getCurrentCategoryItems = () => {
    switch (activeCategory) {
      case 'items':
        return categorizedItems.items;
      case 'consumables':
        return categorizedItems.consumables;
      case 'resources':
        return categorizedItems.resources;
      default:
        return [];
    }
  };

  const handleUse = (item: Item) => {
    if (item.type === 'consumable') {
      useConsumable(item);
      removeItem(item.id, 1);
    }
  };

  const handleDestroy = (item: Item, quantity: number = 1) => {
    if (confirm(`Tem certeza que deseja destruir ${quantity > 1 ? `${quantity}x ` : ''}${item.name}?`)) {
      removeItem(item.id, quantity);
    }
  };

  const handleViewDetails = (item: Item) => {
    setSelectedItem(item);
    setIsDetailsModalOpen(true);
  };

  const handleViewRecipes = (item: Item) => {
    const recipes = getRecipesUsingItem(item.id);
    setRecipesToShow(recipes);
    setIsRecipesModalOpen(true);
  };

  const getItemQuantity = (itemId: string) => {
    const invItem = inventory.items.find(inv => inv.item.id === itemId);
    return invItem?.quantity || 0;
  };

  const currentItems = getCurrentCategoryItems();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Inventário</h1>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {inventory.items.length} / {inventory.maxSlots} slots
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 border-b border-gray-700">
        <button
          onClick={() => setActiveCategory('items')}
          className={`px-4 py-2 font-medium transition-colors ${
            activeCategory === 'items'
              ? 'text-lime-400 border-b-2 border-lime-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Itens ({categorizedItems.items.length})
        </button>
        <button
          onClick={() => setActiveCategory('consumables')}
          className={`px-4 py-2 font-medium transition-colors ${
            activeCategory === 'consumables'
              ? 'text-lime-400 border-b-2 border-lime-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Usáveis ({categorizedItems.consumables.length})
        </button>
        <button
          onClick={() => setActiveCategory('resources')}
          className={`px-4 py-2 font-medium transition-colors ${
            activeCategory === 'resources'
              ? 'text-lime-400 border-b-2 border-lime-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Recursos ({categorizedItems.resources.length})
        </button>
      </div>

      {/* Items Grid */}
      {currentItems.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              Nenhum item nesta categoria
            </p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {currentItems.map((invItem) => (
            <InventorySlot
              key={`${invItem.item.id}-${invItem.quantity}`}
              inventoryItem={invItem}
              onUse={() => handleUse(invItem.item)}
              onDestroy={() => handleDestroy(invItem.item, invItem.quantity)}
              onViewDetails={() => handleViewDetails(invItem.item)}
              onViewRecipes={() => handleViewRecipes(invItem.item)}
              showRecipes={invItem.item.type === 'resource'}
            />
          ))}
        </div>
      )}

      {/* Details Modal */}
      <Modal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        title={selectedItem?.name}
        size="md"
      >
        {selectedItem && (
          <div className="space-y-4">
            <div>
              <p className="text-gray-400 mb-2">{selectedItem.description}</p>
              <div className="text-sm text-gray-500">
                Quantidade: {getItemQuantity(selectedItem.id)}
              </div>
              <div className="text-sm text-gray-500">
                Nível: {selectedItem.level} | Raridade: {selectedItem.rarity}
              </div>
            </div>

            {selectedItem.stats && (
              <div className="border-t border-gray-700 pt-4">
                <h4 className="font-semibold mb-2 text-white">Atributos:</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {Object.entries(selectedItem.stats).map(([stat, value]) => (
                    <div key={stat} className="flex justify-between">
                      <span className="text-gray-400 capitalize">{stat}:</span>
                      <span className="font-medium text-lime-400">+{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-gray-700 pt-4 flex justify-between text-sm">
              <span className="text-gray-400">Venda: {selectedItem.sellPrice} moedas</span>
              <span className="text-gray-400">Compra: {selectedItem.buyPrice} moedas</span>
            </div>
          </div>
        )}
      </Modal>

      {/* Recipes Modal */}
      <Modal
        isOpen={isRecipesModalOpen}
        onClose={() => setIsRecipesModalOpen(false)}
        title="Receitas que usam este item"
        size="lg"
      >
        <div className="space-y-4">
          {recipesToShow.length === 0 ? (
            <p className="text-gray-400 text-center py-8">
              Nenhuma receita usa este item
            </p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {recipesToShow.map((recipe) => {
                const profession = recipe.profession;
                return (
                  <div
                    key={recipe.id}
                    className="bg-gray-800 border border-gray-700 rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-white">{recipe.name}</h4>
                        <p className="text-xs text-gray-400 mt-1">
                          {(recipe as any).resultItem?.description || getItemById(recipe.resultItemId)?.description || 'Item resultante'}
                        </p>
                      </div>
                      <div className="text-xs text-lime-400">
                        {profession} Nv. {recipe.professionLevel}
                      </div>
                    </div>

                    <div className="mb-2">
                      <div className="text-xs font-medium text-gray-400 mb-1">
                        Ingredientes:
                      </div>
                      <div className="space-y-1">
                        {recipe.ingredients.map((ing: any, idx: number) => {
                          const item = getItemById(ing.itemId);
                          return (
                            <div key={idx} className="text-xs text-gray-300">
                              • {item?.name} x{ing.quantity}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>⏱️ {formatTime(recipe.time)}</span>
                      <span>✨ +{recipe.experience} exp</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}

