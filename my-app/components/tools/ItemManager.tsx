'use client';

import React, { useState, useEffect } from 'react';
import { Item, Rarity, ItemType } from '@/types';
import { Card } from '@/components/layouts/Card';
import { Button } from '@/components/layouts/Button';
import { Modal } from '@/components/layouts/Modal';
import { Badge } from '@/components/layouts/Badge';
import { fetchItems, createItem, updateItem, deleteItem } from '@/lib/api';
import { getMockItems } from '@/data/items';

export const ItemManager: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [formData, setFormData] = useState<Partial<Item & { _id?: string }>>({
    name: '',
    description: '',
    type: 'weapon',
    rarity: 'common',
    level: 1,
    stats: {},
    sellPrice: 0,
    buyPrice: 0,
    stackable: false,
    maxStack: undefined,
    image: '',
  });

  // Carregar itens da API
  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const data = await fetchItems();
      setItems(data);
    } catch (error) {
      console.error('Erro ao carregar itens:', error);
      // Tentar usar dados padrão como fallback
      try {
        const { defaultItems } = await import('@/data/items');
        setItems(defaultItems);
      } catch {
        alert('Erro ao carregar itens. Verifique a conexão com o MongoDB.');
      }
    }
  };

  const handleOpenModal = (item?: Item) => {
    if (item) {
      setEditingItem(item);
      setFormData(item);
    } else {
      setEditingItem(null);
      setFormData({
        name: '',
        description: '',
        type: 'weapon',
        rarity: 'common',
        level: 1,
        stats: {},
        sellPrice: 0,
        buyPrice: 0,
        stackable: false,
        maxStack: undefined,
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleSave = async () => {
    if (!formData.name) {
      alert('Nome é obrigatório!');
      return;
    }

    const newItem: any = {
      name: formData.name!,
      description: formData.description || '',
      type: formData.type!,
      rarity: formData.rarity!,
      level: formData.level || 1,
      stats: formData.stats || undefined,
      sellPrice: formData.sellPrice || 0,
      buyPrice: formData.buyPrice || 0,
      stackable: formData.stackable || false,
      maxStack: formData.maxStack,
      image: formData.image || '',
    };
    // Remover id e _id antes de enviar
    delete newItem.id;
    delete newItem._id;

    try {
      if (editingItem) {
        const itemId = (editingItem as any)._id || editingItem.id;
        await updateItem(itemId, newItem);
      } else {
        await createItem(newItem);
      }
      await loadItems();
      handleCloseModal();
    } catch (error: any) {
      alert(error.message || 'Erro ao salvar item');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir este item?')) {
      try {
        await deleteItem(id);
        await loadItems();
      } catch (error: any) {
        alert(error.message || 'Erro ao deletar item');
      }
    }
  };

  const handleAddStat = () => {
    const stat = prompt('Atributo (strength, intelligence, agility, wisdom, vitality, chance):');
    const value = parseInt(prompt('Valor:') || '0');
    
    if (stat && ['strength', 'intelligence', 'agility', 'wisdom', 'vitality', 'chance'].includes(stat)) {
      setFormData(prev => ({
        ...prev,
        stats: {
          ...prev.stats,
          [stat]: value,
        },
      }));
    }
  };

  const handleRemoveStat = (stat: string) => {
    setFormData(prev => {
      const newStats = { ...prev.stats };
      delete newStats[stat as keyof typeof newStats];
      return {
        ...prev,
        stats: newStats,
      };
    });
  };

  const filteredItems = filter === 'all' 
    ? items 
    : items.filter(item => item.type === filter);

  const itemTypes: ItemType[] = [
    'weapon', 'helmet', 'chestplate', 'leggings', 'boots', 
    'ring', 'amulet', 'shield', 'resource', 'consumable', 'quest'
  ];

  const rarities: Rarity[] = ['common', 'uncommon', 'rare', 'epic', 'legendary'];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Gerenciar Itens ({items.length})
        </h2>
        <Button onClick={() => handleOpenModal()}>+ Adicionar Item</Button>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1 rounded ${filter === 'all' ? 'bg-lime-500 text-gray-900' : 'bg-gray-700 text-gray-300'}`}
        >
          Todos
        </button>
        {itemTypes.map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-3 py-1 rounded capitalize ${filter === type ? 'bg-lime-500 text-gray-900' : 'bg-gray-700 text-gray-300'}`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item) => (
          <Card key={(item as any)._id || item.id}>
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{item.name}</h3>
                  <div className="flex gap-2 mt-1">
                    <Badge rarity={item.rarity}>{item.rarity}</Badge>
                    <Badge variant="info">Nv. {item.level}</Badge>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleOpenModal(item)}
                    className="text-blue-500 hover:text-blue-600"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete(item)}
                    className="text-red-500 hover:text-red-600"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              {item.image && (
                <div className="mb-2">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-32 object-cover rounded"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
              )}
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <div>Tipo: {item.type}</div>
                <div>Venda: {item.sellPrice} | Compra: {item.buyPrice}</div>
                {item.stackable && <div>Stackável (max: {item.maxStack || '∞'})</div>}
                {item.stats && Object.keys(item.stats).length > 0 && (
                  <div>Stats: {Object.entries(item.stats).map(([k, v]) => `${k}: +${v}`).join(', ')}</div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingItem ? 'Editar Item' : 'Novo Item'}
        size="lg"
      >
        <div className="space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">ID *</label>
            </div>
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

          <div>
            <label className="block text-sm font-medium mb-1">Descrição</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              rows={2}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">URL da Imagem</label>
            <input
              type="text"
              value={formData.image || ''}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="https://exemplo.com/imagem.png"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
            />
            {formData.image && (
              <div className="mt-2">
                <img 
                  src={formData.image} 
                  alt="Preview" 
                  className="w-32 h-32 object-cover rounded border border-gray-600"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Tipo</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as ItemType })}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              >
                {itemTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Raridade</label>
              <select
                value={formData.rarity}
                onChange={(e) => setFormData({ ...formData, rarity: e.target.value as Rarity })}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              >
                {rarities.map(rarity => (
                  <option key={rarity} value={rarity}>{rarity}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Nível</label>
              <input
                type="number"
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) || 1 })}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Preço de Venda</label>
              <input
                type="number"
                value={formData.sellPrice}
                onChange={(e) => setFormData({ ...formData, sellPrice: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Preço de Compra</label>
              <input
                type="number"
                value={formData.buyPrice}
                onChange={(e) => setFormData({ ...formData, buyPrice: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.stackable}
                onChange={(e) => setFormData({ ...formData, stackable: e.target.checked })}
                className="w-4 h-4"
              />
              <span className="text-sm">Stackável</span>
            </label>
            {formData.stackable && (
              <div className="flex-1">
                <label className="block text-sm font-medium mb-1">Max Stack</label>
                <input
                  type="number"
                  value={formData.maxStack || ''}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    maxStack: e.target.value ? parseInt(e.target.value) : undefined 
                  })}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                  placeholder="999"
                />
              </div>
            )}
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium">Atributos</label>
              <Button size="sm" onClick={handleAddStat}>+ Adicionar</Button>
            </div>
            <div className="space-y-2">
              {formData.stats && Object.entries(formData.stats).map(([stat, value]) => (
                <div key={stat} className="flex justify-between items-center bg-gray-800 p-2 rounded">
                  <span className="text-sm text-white capitalize">
                    {stat}: +{value}
                  </span>
                  <button
                    onClick={() => handleRemoveStat(stat)}
                    className="text-red-500 hover:text-red-600"
                  >
                    🗑️
                  </button>
                </div>
              ))}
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

