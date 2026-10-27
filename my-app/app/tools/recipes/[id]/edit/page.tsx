'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { CraftRecipe, Item, Resource } from '@/types';
import { Card } from '@/components/layouts/Card';
import { Button } from '@/components/layouts/Button';
import { Badge } from '@/components/layouts/Badge';
import { fetchItems, fetchResources, fetchProfessions, fetchRecipe, updateRecipe } from '@/lib/api';
import { getItemById } from '@/data/items';
import { Profession } from '@/types';

export default function EditRecipePage() {
  const router = useRouter();
  const params = useParams();
  const recipeId = params.id as string;

  const [professions, setProfessions] = useState<Profession[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<Partial<CraftRecipe & { resultItem?: any; _id?: string }>>({
    profession: 'alchemist',
    professionLevel: 1,
    resultItemId: '',
    resultItem: undefined,
    ingredients: [],
    experience: 0,
    time: 0,
  });

  const [selectedItemType, setSelectedItemType] = useState<'item' | 'resource'>('item');
  const [newIngredient, setNewIngredient] = useState({ itemId: '', quantity: 1 });

  // Carregar dados
  useEffect(() => {
    loadData();
  }, [recipeId]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [itemsData, resourcesData, professionsData, recipeData] = await Promise.all([
        fetchItems(),
        fetchResources(),
        fetchProfessions(),
        fetchRecipe(recipeId),
      ]);
      
      setItems(itemsData);
      setResources(resourcesData);
      setProfessions(professionsData);
      
      // Carregar receita
      const recipeWithItem = recipeData as any;
      setFormData({
        ...recipeData,
        resultItemId: recipeData.resultItemId || recipeWithItem.resultItem?._id || recipeWithItem.resultItem?.id || '',
        resultItem: recipeWithItem.resultItem || undefined,
      });
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      alert('Erro ao carregar receita');
      router.push('/tools?tab=recipes');
    } finally {
      setLoading(false);
    }
  };

  const handleAddIngredient = () => {
    if (!newIngredient.itemId || newIngredient.quantity < 1) {
      alert('Selecione um item/recurso e informe a quantidade!');
      return;
    }

    // Verificar se já existe
    const exists = formData.ingredients?.some(ing => ing.itemId === newIngredient.itemId);
    if (exists) {
      alert('Este item/recurso já foi adicionado!');
      return;
    }

    setFormData(prev => ({
      ...prev,
      ingredients: [...(prev.ingredients || []), { ...newIngredient }],
    }));

    // Reset form
    setNewIngredient({ itemId: '', quantity: 1 });
  };

  const handleRemoveIngredient = (index: number) => {
    setFormData(prev => ({
      ...prev,
      ingredients: prev.ingredients?.filter((_, i) => i !== index) || [],
    }));
  };

  const handleSave = async () => {
    const resultItemId = formData.resultItemId || formData.resultItem?._id || formData.resultItem?.id;
    if (!resultItemId) {
      alert('Item Resultante é obrigatório!');
      return;
    }

    if (!formData.ingredients || formData.ingredients.length === 0) {
      alert('Adicione pelo menos um ingrediente!');
      return;
    }

    // Mapear profissão: se for _id, buscar a profissão e usar o nome para mapear ao enum
    let professionValue = formData.profession!;
    
    // Se já for um enum válido, usar diretamente
    const newRecipe: any = {
      profession: professionValue,
      professionLevel: formData.professionLevel || 1,
      resultItemId: resultItemId,
      ingredients: formData.ingredients,
      experience: formData.experience || 0,
      time: formData.time || 0,
    };

    try {
      await updateRecipe(recipeId, newRecipe);
      router.push('/tools?tab=recipes');
    } catch (error: any) {
      alert(error.message || 'Erro ao atualizar receita');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-400">Carregando...</p>
      </div>
    );
  }

  const selectedItem = formData.resultItem || 
    (formData.resultItemId && items.find(i => (i as any)._id === formData.resultItemId || i.id === formData.resultItemId)) ||
    (formData.resultItemId && getItemById(formData.resultItemId));

  const availableItems = selectedItemType === 'item' ? items : resources;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Editar Receita</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Edite os detalhes da receita
          </p>
        </div>
        <Button onClick={() => router.push('/tools?tab=recipes')} variant="secondary">
          ← Voltar
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Coluna Esquerda - Formulário */}
        <div className="space-y-6">
          {/* Item Resultante */}
          <Card title="Item Resultante">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Selecione o Item Resultante *</label>
                <select
                  value={formData.resultItemId || formData.resultItem?._id || formData.resultItem?.id || ''}
                  onChange={(e) => {
                    const itemId = e.target.value;
                    const item = items.find(i => (i as any)._id === itemId || i.id === itemId) || getItemById(itemId);
                    setFormData({
                      ...formData,
                      resultItemId: itemId,
                      resultItem: item || undefined
                    });
                  }}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                >
                  <option value="">Selecione um item</option>
                  {items.map(item => (
                    <option key={(item as any)._id || item.id} value={(item as any)._id || item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Informações do Item */}
              {selectedItem && (
                <div className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
                  <div className="flex items-start gap-4">
                    {selectedItem.image && (
                      <div className="flex-shrink-0">
                        <img 
                          src={selectedItem.image.startsWith('/') ? selectedItem.image : `/${selectedItem.image}`}
                          alt={selectedItem.name}
                          className="w-20 h-20 object-cover rounded-lg border-2 border-gray-600"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      </div>
                    )}
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-white text-lg">{selectedItem.name}</h4>
                        <Badge rarity={selectedItem.rarity}>{selectedItem.rarity}</Badge>
                      </div>
                      {selectedItem.description && (
                        <p className="text-sm text-gray-400">{selectedItem.description}</p>
                      )}
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>Tipo: {selectedItem.type}</span>
                        <span>Nível: {selectedItem.level}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Configurações da Receita */}
          <Card title="Configurações">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Profissão</label>
                  <select
                    value={formData.profession}
                    onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                  >
                    {professions.map(prof => {
                      // Mapear nome da profissão para o enum
                      return (
                        <option key={(prof as any)._id} value={prof._id}>
                          {prof.name}
                        </option>
                      );
                    })}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Nível da Profissão</label>
                  <input
                    type="number"
                    value={formData.professionLevel}
                    onChange={(e) => setFormData({ ...formData, professionLevel: parseInt(e.target.value) || 1 })}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                    min="1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Experiência</label>
                  <input
                    type="number"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Tempo (segundos)</label>
                  <input
                    type="number"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                    min="0"
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Coluna Direita - Ingredientes */}
        <div className="space-y-6">
          <Card title="Ingredientes">
            <div className="space-y-4">
              {/* Adicionar Ingrediente */}
              <div className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium mb-2">Tipo</label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setSelectedItemType('item');
                          setNewIngredient({ itemId: '', quantity: newIngredient.quantity });
                        }}
                        className={`flex-1 px-3 py-2 rounded ${selectedItemType === 'item' ? 'bg-lime-500 text-gray-900' : 'bg-gray-700 text-gray-300'}`}
                      >
                        Itens
                      </button>
                      <button
                        onClick={() => {
                          setSelectedItemType('resource');
                          setNewIngredient({ itemId: '', quantity: newIngredient.quantity });
                        }}
                        className={`flex-1 px-3 py-2 rounded ${selectedItemType === 'resource' ? 'bg-lime-500 text-gray-900' : 'bg-gray-700 text-gray-300'}`}
                      >
                        Recursos
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {selectedItemType === 'item' ? 'Item' : 'Recurso'}
                    </label>
                    <select
                      value={newIngredient.itemId}
                      onChange={(e) => setNewIngredient({ ...newIngredient, itemId: e.target.value })}
                      className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                    >
                      <option value="">Selecione...</option>
                      {availableItems.map(item => (
                        <option key={(item as any)._id || item.id} value={(item as any)._id || item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Quantidade</label>
                    <input
                      type="number"
                      value={newIngredient.quantity}
                      onChange={(e) => setNewIngredient({ ...newIngredient, quantity: parseInt(e.target.value) || 1 })}
                      className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                      min="1"
                    />
                  </div>

                  <Button onClick={handleAddIngredient} className="w-full" size="sm">
                    + Adicionar Ingrediente
                  </Button>
                </div>
              </div>

              {/* Tabela de Ingredientes */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-800 border-b border-gray-700">
                      <th className="px-4 py-2 text-left text-sm font-medium text-gray-300">Item/Recurso</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-gray-300">Quantidade</th>
                      <th className="px-4 py-2 text-center text-sm font-medium text-gray-300">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {formData.ingredients && formData.ingredients.length > 0 ? (
                      formData.ingredients.map((ingredient, index) => {
                        const item = items.find(i => (i as any)._id === ingredient.itemId || i.id === ingredient.itemId) ||
                          resources.find(r => (r as any)._id === ingredient.itemId || r.id === ingredient.itemId);
                        
                        return (
                          <tr key={index} className="border-b border-gray-700 hover:bg-gray-800">
                            <td className="px-4 py-3 text-sm text-white">
                              {item ? item.name : ingredient.itemId}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-300">
                              {ingredient.quantity}
                            </td>
                            <td className="px-4 py-3 text-center">
                              <button
                                onClick={() => handleRemoveIngredient(index)}
                                className="text-red-500 hover:text-red-600"
                              >
                                🗑️
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={3} className="px-4 py-8 text-center text-gray-500">
                          Nenhum ingrediente adicionado
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Botões de Ação */}
      <div className="flex gap-4 justify-end">
        <Button onClick={() => router.push('/tools?tab=recipes')} variant="secondary">
          Cancelar
        </Button>
        <Button onClick={handleSave}>
          Salvar Alterações
        </Button>
      </div>
    </div>
  );
}

