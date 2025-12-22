'use client';

import React from 'react';
import { Stats } from '@/types';
import { Card } from '@/components/layouts/Card';

interface CharacterStatsProps {
  stats: Stats;
  title?: string;
}

export const CharacterStats: React.FC<CharacterStatsProps> = ({ stats, title = 'Atributos' }) => {
  const statLabels: Record<keyof Stats, string> = {
    strength: 'Força',
    intelligence: 'Inteligência',
    agility: 'Agilidade',
    wisdom: 'Sabedoria',
    vitality: 'Vitalidade',
    chance: 'Sorte',
  };

  const statIcons: Record<keyof Stats, string> = {
    strength: '⚔️',
    intelligence: '📚',
    agility: '🏃',
    wisdom: '🧠',
    vitality: '❤️',
    chance: '🍀',
  };

  return (
    <Card title={title}>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {(Object.keys(stats) as Array<keyof Stats>).map((stat) => (
          <div key={stat} className="flex items-center space-x-2">
            <span className="text-2xl">{statIcons[stat]}</span>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{statLabels[stat]}</div>
              <div className="text-lg font-semibold text-gray-900 dark:text-white">{stats[stat]}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

