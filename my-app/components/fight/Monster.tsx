'use client';

import React from 'react';
import { Enemy } from '@/types';
import { ProgressBar } from '@/components/layouts/ProgressBar';
import { Badge } from '@/components/layouts/Badge';

interface MonsterProps {
  enemy: Enemy;
  currentHealth: number;
}

export const Monster: React.FC<MonsterProps> = ({ enemy, currentHealth }) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-gray-900 dark:text-white">{enemy.name}</h3>
        <Badge variant="danger">Nv. {enemy.level}</Badge>
      </div>
      {enemy.image && (
        <div className="mb-3 flex justify-center">
          <img 
            src={enemy.image} 
            alt={enemy.name}
            className="w-24 h-24 object-cover rounded-lg border-2 border-gray-600"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      )}
      <ProgressBar
        current={currentHealth}
        max={enemy.maxHealth}
        label="Vida"
        color="red"
      />
    </div>
  );
};

