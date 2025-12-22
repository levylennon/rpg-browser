'use client';

import React from 'react';
import { useCharacter } from '@/hooks/useCharacter';
import { useInventory } from '@/hooks/useInventory';
import { CharacterStats } from '@/components/layouts/CharacterStats';
import { Card } from '@/components/layouts/Card';
import { ProgressBar } from '@/components/layouts/ProgressBar';
import { formatNumber } from '@/lib/utils';

export default function Dashboard() {
  const { character, getTotalStats } = useCharacter();
  const { inventory } = useInventory();
  const totalStats = getTotalStats();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
      </div>

      {/* Character Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Informações do Personagem">
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Nome</span>
                <span className="text-lg font-semibold text-gray-900 dark:text-white">{character.name}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Classe</span>
                <span className="text-lg font-semibold text-gray-900 dark:text-white capitalize">{character.class}</span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Nível</span>
                <span className="text-lg font-semibold text-gray-900 dark:text-white">{character.level}</span>
              </div>
            </div>

            <ProgressBar
              current={character.experience}
              max={character.experienceToNext}
              label="Experiência"
              color="blue"
            />

            <ProgressBar
              current={character.health}
              max={character.maxHealth}
              label="Vida"
              color="red"
            />

            <ProgressBar
              current={character.energy}
              max={character.maxEnergy}
              label="Energia"
              color="yellow"
            />
          </div>
        </Card>

        <Card title="Estatísticas Resumidas">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{totalStats.strength}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Força</div>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{totalStats.intelligence}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Inteligência</div>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{totalStats.agility}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Agilidade</div>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{totalStats.vitality}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Vitalidade</div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Stats */}
      <CharacterStats stats={totalStats} title="Atributos Totais (Base + Equipamentos)" />

      {/* Inventory Summary */}
      <Card title="Resumo do Inventário">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{inventory.items.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Itens Únicos</div>
          </div>
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{inventory.maxSlots}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Slots Máximos</div>
          </div>
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {inventory.items.reduce((sum, item) => sum + item.quantity, 0)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total de Itens</div>
          </div>
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {Math.round((inventory.items.length / inventory.maxSlots) * 100)}%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Inventário Usado</div>
          </div>
        </div>
      </Card>
    </div>
  );
}
