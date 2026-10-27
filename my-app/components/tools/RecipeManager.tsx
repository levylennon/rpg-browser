'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CraftRecipe } from '@/types';
import { Card } from '@/components/layouts/Card';
import { Button } from '@/components/layouts/Button';
import { Badge } from '@/components/layouts/Badge';
import { fetchRecipes, deleteRecipe, fetchProfessions } from '@/lib/api';
import { getItemById } from '@/data/items';
import { Profession } from '@/types';

export const RecipeManager: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [recipes, setRecipes] = useState<CraftRecipe[]>([]);
  const [professions, setProfessions] = useState<Profession[]>([]);
  const [filter, setFilter] = useState<string>('all');

  // Carregar receitas e profissões da API
  useEffect(() => {
    loadRecipes();
    loadProfessions();
    
    // Verificar se há tab=recipes na URL para manter a aba ativa
    const tab = searchParams?.get('tab');
    if (tab === 'recipes') {
      // Tab já está ativa
    }
  }, [searchParams]);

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

  const handleEdit = (recipe: CraftRecipe) => {
    const recipeId = (recipe as any)._id || recipe.id;
    router.push(`/tools/recipes/${recipeId}/edit`);
  };

  const handleNew = () => {
    router.push('/tools/recipes/new');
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

  const filteredRecipes = filter === 'all'
    ? recipes
    : recipes.filter(recipe => recipe.profession === filter);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Gerenciar Receitas ({recipes.length})
        </h2>
        <Button onClick={handleNew}>+ Adicionar Receita</Button>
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
            key={(prof as any)._id || prof._id}
            onClick={() => setFilter((prof as any)._id || prof._id)}
            className={`px-3 py-1 rounded transition-colors flex items-center gap-1 ${filter === ((prof as any)._id || prof._id) ? 'bg-lime-500 text-gray-900 font-semibold' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
          >
            {prof.icon && (
              <img
                src={prof.icon.startsWith('/') ? prof.icon : `/${prof.icon}`}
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
          <Card key={(recipe as any)._id}>
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{recipe.name}</h3>
                  <div className="flex gap-2 mt-1">
                    <Badge variant="info">{professions.find(p => p._id === recipe.profession)?.name}</Badge>
                    <Badge>Nv. {recipe.professionLevel}</Badge>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(recipe)}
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
    </div>
  );
};
