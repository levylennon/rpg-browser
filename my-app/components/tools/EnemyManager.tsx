'use client';

import React, { useState, useEffect } from 'react';
import { Enemy } from '@/types';
import { Card } from '@/components/layouts/Card';
import { Button } from '@/components/layouts/Button';
import { Modal } from '@/components/layouts/Modal';
import { Badge } from '@/components/layouts/Badge';
import { fetchEnemies, createEnemy, updateEnemy, deleteEnemy } from '@/lib/api';
import { getItemById } from '@/data/items';

export const EnemyManager: React.FC = () => {
  const [enemies, setEnemies] = useState<Enemy[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEnemy, setEditingEnemy] = useState<Enemy | null>(null);
  const [formData, setFormData] = useState<Partial<Enemy & { _id?: string }>>({
    name: '',
    level: 1,
    stats: {
      strength: 0,
      intelligence: 0,
      agility: 0,
      wisdom: 0,
      vitality: 0,
      chance: 0,
    },
    health: 0,
    maxHealth: 0,
    rewards: {
      experience: 0,
      gold: 0,
      loot: [],
    },
    image: '',
  });

  // Carregar monstros da API
  useEffect(() => {
    loadEnemies();
  }, []);

  const loadEnemies = async () => {
    try {
      const data = await fetchEnemies();
      setEnemies(data);
    } catch (error) {
      console.error('Erro ao carregar monstros:', error);
      alert('Erro ao carregar monstros. Verifique a conexão com o MongoDB.');
    }
  };

  const handleOpenModal = (enemy?: Enemy) => {
    if (enemy) {
      setEditingEnemy(enemy);
      setFormData(enemy);
    } else {
      setEditingEnemy(null);
      setFormData({
        name: '',
        level: 1,
        stats: {
          strength: 0,
          intelligence: 0,
          agility: 0,
          wisdom: 0,
          vitality: 0,
          chance: 0,
        },
        health: 0,
        maxHealth: 0,
        rewards: {
          experience: 0,
          gold: 0,
          loot: [],
        },
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingEnemy(null);
  };

  const handleSave = async () => {
    if (!formData.name) {
      alert('Nome é obrigatório!');
      return;
    }

    const newEnemy: any = {
      name: formData.name!,
      level: formData.level || 1,
      stats: formData.stats!,
      health: formData.maxHealth || formData.health || 0,
      maxHealth: formData.maxHealth || formData.health || 0,
      rewards: formData.rewards!,
      image: formData.image || '',
    };
    // Remover id e _id antes de enviar
    delete newEnemy.id;
    delete newEnemy._id;

    try {
      if (editingEnemy) {
        const enemyId = (editingEnemy as any)._id || editingEnemy.id;
        await updateEnemy(enemyId, newEnemy);
      } else {
        await createEnemy(newEnemy);
      }
      await loadEnemies();
      handleCloseModal();
    } catch (error: any) {
      alert(error.message || 'Erro ao salvar monstro');
    }
  };

  const handleDelete = async (enemy: any) => {
    if (confirm('Tem certeza que deseja excluir este monstro?')) {
      try {
        const enemyId = enemy._id || enemy.id;
        await deleteEnemy(enemyId);
        await loadEnemies();
      } catch (error: any) {
        alert(error.message || 'Erro ao deletar monstro');
      }
    }
  };

  const handleAddLoot = () => {
    const itemId = prompt('ID do item:');
    const chance = parseFloat(prompt('Chance (0-1):') || '0');
    
    if (itemId && getItemById(itemId)) {
      setFormData(prev => ({
        ...prev,
        rewards: {
          ...prev.rewards!,
          loot: [...(prev.rewards?.loot || []), { itemId, chance }],
        },
      }));
    } else {
      alert('Item não encontrado!');
    }
  };

  const handleRemoveLoot = (index: number) => {
    setFormData(prev => ({
      ...prev,
      rewards: {
        ...prev.rewards!,
        loot: prev.rewards?.loot?.filter((_, i) => i !== index) || [],
      },
    }));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Gerenciar Monstros ({enemies.length})
        </h2>
        <Button onClick={() => handleOpenModal()}>+ Adicionar Monstro</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {enemies.map((enemy) => (
          <Card key={(enemy as any)._id || enemy.id}>
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{enemy.name}</h3>
                  <Badge variant="danger">Nv. {enemy.level}</Badge>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleOpenModal(enemy)}
                    className="text-blue-500 hover:text-blue-600"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete(enemy)}
                    className="text-red-500 hover:text-red-600"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              {enemy.image && (
                <div className="mb-2">
                  <img 
                    src={enemy.image} 
                    alt={enemy.name}
                    className="w-full h-32 object-cover rounded"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
              )}
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <div>Vida: {enemy.maxHealth}</div>
                <div>Força: {enemy.stats.strength}</div>
                <div>Recompensa: {enemy.rewards.experience} exp, {enemy.rewards.gold} moedas</div>
                <div>Loot: {enemy.rewards.loot?.length || 0} itens</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingEnemy ? 'Editar Monstro' : 'Novo Monstro'}
        size="lg"
      >
        <div className="space-y-4">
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

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nível</label>
              <input
                type="number"
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) || 1 })}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Vida Máxima</label>
              <input
                type="number"
                value={formData.maxHealth}
                onChange={(e) => setFormData({ 
                  ...formData, 
                  maxHealth: parseInt(e.target.value) || 0,
                  health: parseInt(e.target.value) || 0,
                })}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              />
            </div>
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

          <div>
            <label className="block text-sm font-medium mb-2">Atributos</label>
            <div className="grid grid-cols-3 gap-2">
              {(['strength', 'intelligence', 'agility', 'wisdom', 'vitality', 'chance'] as const).map((stat) => (
                <div key={stat}>
                  <label className="block text-xs text-gray-400 mb-1 capitalize">{stat}</label>
                  <input
                    type="number"
                    value={formData.stats?.[stat] || 0}
                    onChange={(e) => setFormData({
                      ...formData,
                      stats: {
                        ...formData.stats!,
                        [stat]: parseInt(e.target.value) || 0,
                      },
                    })}
                    className="w-full px-2 py-1 bg-gray-700 border border-gray-600 rounded text-white text-sm"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Recompensas</label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Experiência</label>
                <input
                  type="number"
                  value={formData.rewards?.experience || 0}
                  onChange={(e) => setFormData({
                    ...formData,
                    rewards: {
                      ...formData.rewards!,
                      experience: parseInt(e.target.value) || 0,
                    },
                  })}
                  className="w-full px-2 py-1 bg-gray-700 border border-gray-600 rounded text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Moedas</label>
                <input
                  type="number"
                  value={formData.rewards?.gold || 0}
                  onChange={(e) => setFormData({
                    ...formData,
                    rewards: {
                      ...formData.rewards!,
                      gold: parseInt(e.target.value) || 0,
                    },
                  })}
                  className="w-full px-2 py-1 bg-gray-700 border border-gray-600 rounded text-white text-sm"
                />
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium">Loot</label>
              <Button size="sm" onClick={handleAddLoot}>+ Adicionar Item</Button>
            </div>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {formData.rewards?.loot?.map((loot, index) => {
                const item = getItemById(loot.itemId);
                return (
                  <div key={index} className="flex justify-between items-center bg-gray-800 p-2 rounded">
                    <span className="text-sm text-white">
                      {item?.name || loot.itemId} ({loot.chance * 100}%)
                    </span>
                    <button
                      onClick={() => handleRemoveLoot(index)}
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

