'use client';

import React, { useState, useEffect } from 'react';
import { Resource } from '@/types';
import { Card } from '@/components/layouts/Card';
import { Button } from '@/components/layouts/Button';
import { Modal } from '@/components/layouts/Modal';
import { Badge } from '@/components/layouts/Badge';
import { fetchResources, createResource, updateResource, deleteResource } from '@/lib/api';
import { defaultResources } from '@/data/resources';

export const ResourceManager: React.FC = () => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);
  const [formData, setFormData] = useState<Partial<Resource & { _id?: string }>>({
    name: '',
    description: '',
    image: '',
    level: 1,
    sellPrice: 0,
    buyPrice: 0,
  });

  // Carregar recursos da API
  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = async () => {
    try {
      const data = await fetchResources();
      setResources(data);
    } catch (error) {
      console.error('Erro ao carregar recursos:', error);
      // Tentar usar dados padrão como fallback
      setResources(defaultResources);
    }
  };

  const handleOpenModal = (resource?: Resource) => {
    if (resource) {
      setEditingResource(resource);
      setFormData(resource);
    } else {
      setEditingResource(null);
      setFormData({
        name: '',
        description: '',
        image: '',
        level: 1,
        sellPrice: 0,
        buyPrice: 0,
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingResource(null);
  };

  const handleSave = async () => {
    if (!formData.name) {
      alert('Nome é obrigatório!');
      return;
    }

    const newResource: any = {
      name: formData.name!,
      description: formData.description || '',
      image: formData.image || '',
      level: formData.level || 1,
      sellPrice: formData.sellPrice || 0,
      buyPrice: formData.buyPrice || 0,
    };
    // Remover id e _id antes de enviar
    delete newResource.id;
    delete newResource._id;

    try {
      if (editingResource) {
        const resourceId = (editingResource as any)._id || editingResource.id;
        await updateResource(resourceId, newResource);
      } else {
        await createResource(newResource);
      }
      await loadResources();
      handleCloseModal();
    } catch (error: any) {
      alert(error.message || 'Erro ao salvar recurso');
    }
  };

  const handleDelete = async (resource: any) => {
    if (confirm('Tem certeza que deseja excluir este recurso?')) {
      try {
        const resourceId = resource._id || resource.id;
        await deleteResource(resourceId);
        await loadResources();
      } catch (error: any) {
        alert(error.message || 'Erro ao deletar recurso');
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Gerenciar Recursos</h2>
        <Button onClick={() => handleOpenModal()} size="sm">
          + Novo Recurso
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {resources.map((resource) => (
          <Card key={(resource as any)._id || resource.id}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {resource.image && (
                    <img 
                      src={resource.image.startsWith('/') ? resource.image : `/${resource.image}`}
                      alt={resource.name}
                      className="w-12 h-12 object-cover rounded-lg border border-gray-600"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  )}
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                      {resource.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge>Nv. {resource.level}</Badge>
                      <span className="text-xs text-gray-500 dark:text-gray-500">
                        💰 {resource.sellPrice}
                      </span>
                    </div>
                  </div>
                </div>
                {resource.description && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {resource.description}
                  </p>
                )}
              </div>
              <div className="flex gap-2 ml-2">
                <button
                  onClick={() => handleOpenModal(resource)}
                  className="text-blue-500 hover:text-blue-600"
                >
                  ✏️
                </button>
                <button
                  onClick={() => handleDelete(resource)}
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
        title={editingResource ? 'Editar Recurso' : 'Novo Recurso'}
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
              placeholder="Ex: Madeira"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">URL da Imagem</label>
            <input
              type="text"
              value={formData.image || ''}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              placeholder="Ex: /images/resources/wood.png ou https://exemplo.com/imagem.png"
            />
            {formData.image && (
              <div className="mt-2">
                <img 
                  src={formData.image.startsWith('/') ? formData.image : `/${formData.image}`}
                  alt="Preview"
                  className="w-16 h-16 object-cover rounded-lg border border-gray-600"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Nível</label>
            <input
              type="number"
              value={formData.level || 1}
              onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) || 1 })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              min="1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Valor de Venda *</label>
            <input
              type="number"
              value={formData.sellPrice || 0}
              onChange={(e) => setFormData({ ...formData, sellPrice: parseFloat(e.target.value) || 0 })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              min="0"
              step="0.01"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Valor de Compra</label>
            <input
              type="number"
              value={formData.buyPrice || 0}
              onChange={(e) => setFormData({ ...formData, buyPrice: parseFloat(e.target.value) || 0 })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              min="0"
              step="0.01"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Descrição</label>
            <textarea
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
              rows={3}
              placeholder="Ex: Madeira básica para crafting"
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button onClick={handleSave} className="flex-1">
              {editingResource ? 'Atualizar' : 'Criar'}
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

