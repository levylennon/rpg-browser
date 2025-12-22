'use client';

import React, { useState } from 'react';
import { useCharacter } from '@/hooks/useCharacter';
import { useInventory } from '@/hooks/useInventory';
import { getRecipesByProfession, defaultRecipes, initRecipesCache } from '@/data/recipes';
import { professions } from '@/data/professions';
import { Card } from '@/components/layouts/Card';
import { Button } from '@/components/layouts/Button';
import { Badge } from '@/components/layouts/Badge';
import { Modal } from '@/components/layouts/Modal';
import { CraftRecipe } from '@/types';
import { getItemById, getItemByIdAsync, initItemsCache } from '@/data/items';
import { formatTime } from '@/lib/utils';

export default function CraftPage() {
  const { character, addProfessionExperience } = useCharacter();
  const { inventory, hasItem, addItem, removeItem } = useInventory();
  const [selectedProfession, setSelectedProfession] = useState<string | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<CraftRecipe | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [crafting, setCrafting] = useState(false);
  const [recipes, setRecipes] = useState<CraftRecipe[]>(defaultRecipes);

  // Carregar receitas e itens da API
  React.useEffect(() => {
    initRecipesCache().then(setRecipes).catch(() => {
      setRecipes(defaultRecipes);
    });
    initItemsCache();
  }, []);

  const availableRecipes = selectedProfession
    ? recipes.filter(r => r.profession === selectedProfession)
    : [];

  const canCraft = (recipe: CraftRecipe): boolean => {
    if (character.professionLevels[recipe.profession] < recipe.professionLevel) {
      return false;
    }
    return recipe.ingredients.every(ing => hasItem(ing.itemId, ing.quantity));
  };

  const handleCraft = async (recipe: CraftRecipe) => {
    if (!canCraft(recipe)) return;

    setCrafting(true);

    // Remover ingredientes
    recipe.ingredients.forEach(ing => {
      removeItem(ing.itemId, ing.quantity);
    });

    // Simular tempo de craft
    await new Promise(resolve => setTimeout(resolve, recipe.time * 100));

    // Adicionar item resultante (buscar pelo resultItemId se resultItem não estiver disponível)
    const resultItem = (recipe as any).resultItem || await getItemByIdAsync(recipe.resultItemId);
    if (resultItem) {
      addItem(resultItem, 1);
    }

    // Adicionar experiência
    addProfessionExperience(recipe.profession, recipe.experience);

    setCrafting(false);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Craft</h1>
      </div>

      {/* Profession Selection */}
      <Card title="Selecione uma Profissão">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {professions.map((profession) => {
            const level = character.professionLevels[profession.id];
            const isSelected = selectedProfession === profession.id;

            return (
              <button
                key={profession.id}
                onClick={() => setSelectedProfession(profession.id)}
                className={`p-4 rounded-lg border-2 transition-colors ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl mb-2">{profession.name}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Nível {level}</div>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Recipes */}
      {selectedProfession && (
        <Card title={`Receitas - ${professions.find(p => p.id === selectedProfession)?.name}`}>
          {availableRecipes.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">
              Nenhuma receita disponível para esta profissão
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableRecipes.map((recipe) => {
                const canCraftRecipe = canCraft(recipe);
                const playerLevel = character.professionLevels[recipe.profession];

                return (
                  <div
                    key={recipe.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{recipe.name}</h3>
                      <Badge variant={canCraftRecipe ? 'success' : 'warning'}>
                        Nv. {recipe.professionLevel}
                      </Badge>
                    </div>

                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {(recipe as any).resultItem?.description || getItemById(recipe.resultItemId)?.description || 'Item resultante'}
                    </div>

                    <div className="mb-4">
                      <div className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Ingredientes:
                      </div>
                      <div className="space-y-1">
                        {recipe.ingredients.map((ing, idx) => {
                          const item = getItemById(ing.itemId);
                          const hasEnough = hasItem(ing.itemId, ing.quantity);
                          return (
                            <div
                              key={idx}
                              className={`text-xs ${
                                hasEnough
                                  ? 'text-gray-600 dark:text-gray-400'
                                  : 'text-red-600 dark:text-red-400'
                              }`}
                            >
                              • {item?.name} x{ing.quantity}
                              {!hasEnough && ' (insuficiente)'}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500 mb-4">
                      <span>⏱️ {formatTime(recipe.time)}</span>
                      <span>✨ +{recipe.experience} exp</span>
                    </div>

                    <Button
                      onClick={() => {
                        setSelectedRecipe(recipe);
                        setIsModalOpen(true);
                      }}
                      disabled={!canCraftRecipe || playerLevel < recipe.professionLevel || crafting}
                      className="w-full"
                      size="sm"
                    >
                      {playerLevel < recipe.professionLevel
                        ? 'Nível insuficiente'
                        : canCraftRecipe
                        ? 'Criar'
                        : 'Ingredientes insuficientes'}
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedRecipe?.name}
        size="md"
      >
        {selectedRecipe && (
          <div className="space-y-4">
            <p className="text-gray-600 dark:text-gray-400">
              Tempo de criação: {formatTime(selectedRecipe.time)}
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              Experiência ganha: {selectedRecipe.experience} exp
            </p>
            <Button
              onClick={() => handleCraft(selectedRecipe)}
              disabled={!canCraft(selectedRecipe) || crafting}
              isLoading={crafting}
              className="w-full"
            >
              {crafting ? 'Criando...' : 'Confirmar Criação'}
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}

