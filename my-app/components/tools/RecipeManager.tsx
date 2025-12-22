'use client';

import React, { useState, useEffect } from 'react';
import { CraftRecipe, ProfessionType } from '@/types';
import { Card } from '@/components/layouts/Card';
import { Button } from '@/components/layouts/Button';
import { Modal } from '@/components/layouts/Modal';
import { Badge } from '@/components/layouts/Badge';
import { fetchRecipes, createRecipe, updateRecipe, deleteRecipe, fetchItems, fetchProfessions } from '@/lib/api';
import { getItemById } from '@/data/items';
import { Profession } from '@/types';

export const RecipeManager: React.FC = () => {
  const [recipes, setRecipes] = useState<CraftRecipe[]>([]);
  const [professions, setProfessions] = useState<Profession[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState<CraftRecipe | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [formData, setFormData] = useState<Partial<CraftRecipe & { resultItem?: any; _id?: string }>>({
    name: '',
    profession: 'alchemist',
    professionLevel: 1,
    resultItemId: '',
    resultItem: undefined,
    ingredients: [],
    experience: 0,
    time: 0,
  });

  const [items, setItems] = useState<any[]>([]);

  // Carregar receitas, profissões e itens da API
  useEffect(() => {
    loadRecipes();
    loadProfessions();
    loadItems();
  }, []);

  const loadRecipes = async () => {
    try {
      const data = await fetchRecipes();
      setRecipes(data);
    } catch (error) {
      console.error('Erro ao carregar receitas:', error);
      // Tentar usar dados padrão como fallback
      try {
        const { defaultRecipes } = await import('@/data/recipes');
        setRecipes(defaultRecipes);
      } catch {
        alert('Erro ao carregar receitas. Verifique a conexão com o MongoDB.');
      }
    }
  };

  const loadItems = async () => {
    try {
      const data = await fetchItems();
      setItems(data);
    } catch (error) {
      console.error('Erro ao carregar itens:', error);
    }
  };

  const loadProfessions = async () => {
    try {
      const data = await fetchProfessions();
      setProfessions(data);
    } catch (error) {
      console.error('Erro ao carregar profissões:', error);
      // Fallback para dados padrão
      try {
        const { professions: defaultProfessions } = await import('@/data/professions');
        setProfessions(defaultProfessions);
      } catch {
        // Ignorar erro
      }
    }
  };

  const handleOpenModal = (recipe?: CraftRecipe) => {
    if (recipe) {
      setEditingRecipe(recipe);
      const recipeWithItem = recipe as any;
      setFormData({
        ...recipe,
        resultItemId: recipe.resultItemId || recipeWithItem.resultItem?._id || recipeWithItem.resultItem?.id || '',
        resultItem: recipeWithItem.resultItem || getItemById(recipe.resultItemId) || undefined,
      });
    } else {
      setEditingRecipe(null);
      setFormData({
        name: '',
        profession: 'alchemist',
        professionLevel: 1,
        resultItemId: '',
        resultItem: undefined,
        ingredients: [],
        experience: 0,
        time: 0,
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingRecipe(null);
  };

  const handleSave = async () => {
    const resultItemId = formData.resultItemId || formData.resultItem?._id || formData.resultItem?.id;
    if (!formData.name || !resultItemId) {
      alert('Nome e Item Resultante são obrigatórios!');
      return;
    }

    const newRecipe: any = {
      name: formData.name!,
      profession: formData.profession!,
      professionLevel: formData.professionLevel || 1,
      resultItemId: resultItemId,
      ingredients: formData.ingredients || [],
      experience: formData.experience || 0,
      time: formData.time || 0,
    };
    // Remover id e _id antes de enviar
    delete newRecipe.id;
    delete newRecipe._id;

    try {
      if (editingRecipe) {
        const recipeId = (editingRecipe as any)._id || editingRecipe.id;
        await updateRecipe(recipeId, newRecipe);
      } else {
        await createRecipe(newRecipe);
      }
      await loadRecipes();
      handleCloseModal();
    } catch (error: any) {
      alert(error.message || 'Erro ao salvar receita');
    }
  };

  const handleDelete = async (recipe: any) => {
    if (confirm('Tem certeza que deseja excluir esta receita?')) {
      try {
        const recipeId = recipe._id || recipe.id;
        await deleteRecipe(recipeId);
        await loadRecipes();
      } catch (error: any) {
        alert(error.message || 'Erro ao deletar receita');
      }
    }
  };

  const handleAddIngredient = () => {
    const itemId = prompt('ID do item:');
    const quantity = parseInt(prompt('Quantidade:') || '1');

    if (itemId && getItemById(itemId)) {
      setFormData(prev => ({
        ...prev,
        ingredients: [...(prev.ingredients || []), { itemId, quantity }],
      }));
    } else {
      alert('Item não encontrado!');
    }
  };

  const handleRemoveIngredient = (index: number) => {
    setFormData(prev => ({
      ...prev,
      ingredients: prev.ingredients?.filter((_, i) => i !== index) || [],
    }));
  };

  const filteredRecipes = filter === 'all'
    ? recipes
    : recipes.filter(recipe => recipe.profession === filter);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Gerenciar Receitas ({recipes.length})
        </h2>
        <Button onClick={() => handleOpenModal()}>+ Adicionar Receita</Button>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1 rounded transition-colors ${filter === 'all' ? 'bg-lime-500 text-gray-900 font-semibold' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
        >
          Todas
        </button>
        {professions.map(prof => (
          <button
            key={prof._id}
            onClick={() => setFilter(prof._id)}
            className={`px-3 py-1 rounded transition-colors flex items-center gap-1 ${filter === prof._id ? 'bg-lime-500 text-gray-900 font-semibold' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
          >
            {prof.icon && (
              <img
                src={prof.icon}
                alt={prof.name}
                className="w-4 h-4 object-cover rounded"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            )}
            <span>{prof.name}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRecipes.map((recipe) => (
          <Card key={(recipe as any)._id || recipe.id}>
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{recipe.name}</h3>
                  <div className="flex gap-2 mt-1">
                    <Badge variant="info">{recipe.profession}</Badge>
                    <Badge>Nv. {recipe.professionLevel}</Badge>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleOpenModal(recipe)}
                    className="text-blue-500 hover:text-blue-600"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete(recipe)}
                    className="text-red-500 hover:text-red-600"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <div>Resultado: {(recipe as any).resultItem?.name || getItemById(recipe.resultItemId)?.name || recipe.resultItemId}</div>
                <div>Ingredientes: {recipe.ingredients.length}</div>
                <div>Experiência: {recipe.experience} | Tempo: {recipe.time}s</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingRecipe ? 'Editar Receita' : 'Nova Receita'}
        size="lg"
      >
        <div className="space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nome *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Profissão</label>
              <select
                value={formData.profession}
                onChange={(e) => setFormData({ ...formData, profession: e.target.value as ProfessionType })}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              >
                {professions.map(prof => (
                  <option key={prof._id} value={prof._id}>
                    {prof.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Nível da Profissão</label>
              <input
                type="number"
                value={formData.professionLevel}
                onChange={(e) => setFormData({ ...formData, professionLevel: parseInt(e.target.value) || 1 })}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Item Resultante *</label>
            <select
              value={formData.resultItemId || formData.resultItem?._id || formData.resultItem?.id || ''}
              onChange={(e) => {
                const item = getItemById(e.target.value);
                setFormData({
                  ...formData,
                  resultItemId: e.target.value,
                  resultItem: item || undefined
                });
              }}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
            >
              <option value="">Selecione um item</option>
              {items.map(item => (
                <option key={(item as any)._id || item.id} value={(item as any)._id || item.id}>{item.name}</option>
              ))}
            </select>
            {(formData.resultItem || (formData.resultItemId && getItemById(formData.resultItemId))) && (
              <div className="mt-2 text-sm text-gray-400">
                {(formData.resultItem || getItemById(formData.resultItemId!))?.description}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Experiência</label>
              <input
                type="number"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Tempo (segundos)</label>
              <input
                type="number"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium">Ingredientes</label>
              <Button size="sm" onClick={handleAddIngredient}>+ Adicionar</Button>
            </div>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {formData.ingredients?.map((ing, index) => {
                const item = getItemById(ing.itemId);
                return (
                  <div key={index} className="flex justify-between items-center bg-gray-800 p-2 rounded">
                    <span className="text-sm text-white">
                      {item?.name || ing.itemId} x{ing.quantity}
                    </span>
                    <button
                      onClick={() => handleRemoveIngredient(index)}
                      className="text-red-500 hover:text-red-600"
                    >
                      🗑️
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={handleCloseModal} className="flex-1">
              Cancelar
            </Button>
            <Button onClick={handleSave} className="flex-1">
              Salvar
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

