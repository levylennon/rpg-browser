'use client';

import React from 'react';
import { useCharacter } from '@/hooks/useCharacter';
import { professions } from '@/data/professions';
import { Card } from '@/components/layouts/Card';
import { ProgressBar } from '@/components/layouts/ProgressBar';
import { Badge } from '@/components/layouts/Badge';

export default function ProfessionsPage() {
  const { character } = useCharacter();

  const getProfessionLevel = (professionId: string) => {
    return character.professionLevels[professionId as keyof typeof character.professionLevels] || 1;
  };

  const getProfessionExp = (professionId: string) => {
    return character.professionExperience[professionId as keyof typeof character.professionExperience] || 0;
  };

  const getExpToNext = (level: number) => {
    return level * 50;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Profissões</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {professions.map((profession) => {
          const level = getProfessionLevel(profession.id);
          const exp = getProfessionExp(profession.id);
          const expToNext = getExpToNext(level);

          return (
            <Card key={profession.id} title={profession.name}>
              <div className="space-y-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">{profession.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Nível</span>
                  <Badge variant="info">{level}</Badge>
                </div>

                <ProgressBar
                  current={exp}
                  max={expToNext}
                  label="Experiência"
                  color="purple"
                />

                <div className="text-xs text-gray-500 dark:text-gray-500 text-center">
                  {exp} / {expToNext} exp
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

