'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card } from '@/components/layouts/Card';
import { Button } from '@/components/layouts/Button';
import { EnemyManager } from '@/components/tools/EnemyManager';
import { ItemManager } from '@/components/tools/ItemManager';
import { RecipeManager } from '@/components/tools/RecipeManager';
import { ProfessionManager } from '@/components/tools/ProfessionManager';
import { ResourceManager } from '@/components/tools/ResourceManager';

type TabType = 'enemies' | 'items' | 'recipes' | 'professions' | 'resources';

export default function ToolsPage() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<TabType>('enemies');

  useEffect(() => {
    const tab = searchParams?.get('tab') as TabType;
    if (tab && ['enemies', 'items', 'recipes', 'professions', 'resources'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const tabs = [
    { id: 'enemies' as TabType, label: 'Monstros', icon: '👹' },
    { id: 'items' as TabType, label: 'Itens/Equipamentos', icon: '⚔️' },
    { id: 'recipes' as TabType, label: 'Receitas', icon: '📜' },
    { id: 'professions' as TabType, label: 'Profissões', icon: '🔧' },
    { id: 'resources' as TabType, label: 'Recursos', icon: '📦' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Ferramentas Administrativas</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Gerencie dados mockados do jogo (monstros, itens, receitas, etc.)
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-700">
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 font-medium transition-colors border-b-2 ${
                activeTab === tab.id
                  ? 'text-lime-400 border-lime-400'
                  : 'text-gray-400 border-transparent hover:text-gray-300'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'enemies' && <EnemyManager />}
        {activeTab === 'items' && <ItemManager />}
        {activeTab === 'recipes' && <RecipeManager />}
        {activeTab === 'professions' && <ProfessionManager />}
        {activeTab === 'resources' && <ResourceManager />}
      </div>
    </div>
  );
}

