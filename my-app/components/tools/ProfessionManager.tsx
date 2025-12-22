'use client';

import React, { useState, useEffect } from 'react';
import { Profession, ProfessionType } from '@/types';
import { Card } from '@/components/layouts/Card';
import { Button } from '@/components/layouts/Button';
import { Modal } from '@/components/layouts/Modal';
import { fetchProfessions, createProfession, updateProfession, deleteProfession } from '@/lib/api';
import { professions as defaultProfessions } from '@/data/professions';

export const ProfessionManager: React.FC = () => {
  const [professions, setProfessions] = useState<Profession[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProfession, setEditingProfession] = useState<Profession | null>(null);
  const [formData, setFormData] = useState<Partial<Profession & { _id?: string }>>({
    name: '',
    description: '',
    icon: '',
  });

  // Carregar profissões da API
  useEffect(() => {
    loadProfessions();
  }, []);

  const loadProfessions = async () => {
    try {
      const data = await fetchProfessions();
      setProfessions(data);
    } catch (error) {
      console.error('Erro ao carregar profissões:', error);
      // Tentar usar dados padrão como fallback
      setProfessions(defaultProfessions);
    }
  };

  const handleOpenModal = (profession?: Profession) => {
    if (profession) {
      setEditingProfession(profession);
      setFormData(profession);
    } else {
      setEditingProfession(null);
      setFormData({
        name: '',
        description: '',
        icon: '',
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProfession(null);
  };

  const handleSave = async () => {
    if (!formData.name) {
      alert('Nome é obrigatório!');
      return;
    }

    const newProfession: any = {
      name: formData.name!,
      description: formData.description || '',
      icon: formData.icon || '',
    };
    // Remover id e _id antes de enviar (será gerado pelo MongoDB)
    delete newProfession.id;
    delete newProfession._id;

    try {
      if (editingProfession) {
        const professionId = (editingProfession as any)._id || editingProfession.id;
        await updateProfession(professionId, newProfession);
      } else {
        await createProfession(newProfession);
      }
      await loadProfessions();
      handleCloseModal();
    } catch (error: any) {
      alert(error.message || 'Erro ao salvar profissão');
    }
  };

  const handleDelete = async (profession: any) => {
    if (confirm('Tem certeza que deseja excluir esta profissão?')) {
      try {
        const professionId = profession._id || profession.id;
        await deleteProfession(professionId);
        await loadProfessions();
      } catch (error: any) {
        alert(error.message || 'Erro ao deletar profissão');
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Gerenciar Profissões</h2>
        <Button onClick={() => handleOpenModal()} size="sm">
          + Nova Profissão
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {professions.map((profession) => (
          <Card key={(profession as any)._id || profession.id}>
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg flex items-center gap-2">
                  {profession.icon && (
                    <img 
                      src={profession.icon} 
                      alt={profession.name}
                      className="w-6 h-6 object-cover rounded"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  )}
                  {profession.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {profession.description}
                </p>
                <div className="mt-2">
                  <span className="text-xs text-gray-500 dark:text-gray-500">
                    ID: {profession.id}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleOpenModal(profession)}
                  className="text-blue-500 hover:text-blue-600"
                >
                  ✏️
                </button>
                <button
                  onClick={() => handleDelete(profession)}
                  className="text-red-500 hover:text-red-600"
                >
                  🗑️
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingProfession ? 'Editar Profissão' : 'Nova Profissão'}
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nome *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              placeholder="Ex: Alquimista"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Descrição</label>
            <textarea
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              rows={3}
              placeholder="Ex: Cria poções e elixires mágicos"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">URL da Imagem</label>
            <input
              type="text"
              value={formData.icon || ''}
              onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              placeholder="Ex: /images/professions/alchemist.png ou https://exemplo.com/imagem.png"
            />
            {formData.icon && (
              <div className="mt-2">
                <img 
                  src={formData.icon.startsWith('/') ? formData.icon : formData.icon}
                  alt="Preview"
                  className="w-16 h-16 object-cover rounded-lg border border-gray-600"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>

          <div className="flex gap-2 pt-4">
            <Button onClick={handleSave} className="flex-1">
              {editingProfession ? 'Atualizar' : 'Criar'}
            </Button>
            <Button onClick={handleCloseModal} variant="secondary" className="flex-1">
              Cancelar
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

