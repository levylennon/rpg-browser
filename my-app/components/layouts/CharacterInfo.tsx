'use client';

import React from 'react';
import { Character, Stats } from '@/types';
import { Card } from '@/components/layouts/Card';
import { ProgressBar } from '@/components/layouts/ProgressBar';

interface CharacterInfoProps {
  character: Character;
  baseStats: Stats;
  totalStats: Stats;
}

export const CharacterInfo: React.FC<CharacterInfoProps> = ({
  character,
  baseStats,
  totalStats,
}) => {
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
    <div className="space-y-4">
      {/* Character Basic Info */}
      <Card title={`${character.name} - Nível ${character.level}`}>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">Classe</span>
            <span className="text-sm font-semibold text-gray-900 dark:text-white capitalize">
              {character.class}
            </span>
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

      {/* Base Stats */}
      <Card title="Atributos Base">
        <div className="space-y-3">
          {(Object.keys(baseStats) as Array<keyof Stats>).map((stat) => {
            const baseValue = baseStats[stat];
            const totalValue = totalStats[stat];
            const bonus = totalValue - baseValue;

            return (
              <div key={stat} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{statIcons[stat]}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {statLabels[stat]}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    {baseValue}
                  </span>
                  {bonus > 0 && (
                    <span className="text-xs text-lime-400 font-semibold">
                      (+{bonus})
                    </span>
                  )}
                  <span className="text-sm font-bold text-lime-400">
                    = {totalValue}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Other Stats */}
      <Card title="Outras Estatísticas">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Peso Máximo</span>
            <span className="font-semibold text-gray-900 dark:text-white">1000</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Iniciativa</span>
            <span className="font-semibold text-gray-900 dark:text-white">0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Crítico</span>
            <span className="font-semibold text-gray-900 dark:text-white">0%</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

