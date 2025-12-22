'use client';

import React from 'react';
import { Character } from '@/types';
import { ProgressBar } from '@/components/layouts/ProgressBar';
import { Badge } from '@/components/layouts/Badge';

interface FighterProps {
  character: Character;
  currentHealth: number;
  level: number;
}

export const Fighter: React.FC<FighterProps> = ({ character, currentHealth, level }) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-gray-900 dark:text-white">Você</h3>
        <Badge>Nv. {level}</Badge>
      </div>
      <ProgressBar
        current={currentHealth}
        max={character.maxHealth}
        label="Vida"
        color="red"
      />
    </div>
  );
};

