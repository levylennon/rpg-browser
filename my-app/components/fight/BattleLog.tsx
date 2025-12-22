'use client';

import React from 'react';
import { Card } from '@/components/layouts/Card';

interface BattleLogProps {
  logs: string[];
}

export const BattleLog: React.FC<BattleLogProps> = ({ logs }) => {
  return (
    <Card title="Log da Batalha">
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {logs.map((log, idx) => (
          <div key={idx} className="text-sm text-gray-700 dark:text-gray-300">
            {log}
          </div>
        ))}
      </div>
    </Card>
  );
};

