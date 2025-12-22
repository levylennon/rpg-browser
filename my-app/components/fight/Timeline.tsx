'use client';

import React from 'react';
import { Battle } from '@/types';

interface TimelineProps {
  battle: Battle;
}

export const Timeline: React.FC<TimelineProps> = ({ battle }) => {
  // Componente para mostrar a timeline do combate
  // Pode ser expandido no futuro para mostrar turnos, ações, etc.
  return (
    <div className="text-sm text-gray-400">
      Turno: {battle.turn === 'player' ? 'Jogador' : 'Inimigo'}
    </div>
  );
};

