'use client';

import React from 'react';
import { Item } from '@/types';
import { Card } from '@/components/layouts/Card';
import { Badge } from '@/components/layouts/Badge';
import { getRarityBgColor } from '@/lib/utils';

interface ItemCardProps {
  item: Item;
  quantity?: number;
  onClick?: () => void;
  showStats?: boolean;
  className?: string;
}

export const ItemCard: React.FC<ItemCardProps> = ({
  item,
  quantity,
  onClick,
  showStats = true,
  className = '',
}) => {
  const rarityBg = getRarityBgColor(item.rarity);

  return (
    <Card
      className={`cursor-pointer hover:shadow-lg transition-shadow ${rarityBg} ${className}`}
      onClick={onClick}
    >
      {item.image && (
        <div className="mb-3 flex justify-center">
          <img 
            src={item.image} 
            alt={item.name}
            className="w-32 h-32 object-cover rounded-lg border-2 border-gray-600"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      )}
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-gray-900 dark:text-white">{item.name}</h4>
            <Badge rarity={item.rarity}>{item.rarity}</Badge>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{item.description}</p>
          <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-500">
            <span>Nv. {item.level}</span>
            {quantity !== undefined && item.stackable && (
              <span>Qtd: {quantity}</span>
            )}
          </div>
        </div>
      </div>

      {showStats && item.stats && (
        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-2 gap-2 text-xs">
            {Object.entries(item.stats).map(([stat, value]) => (
              <div key={stat} className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400 capitalize">{stat}:</span>
                <span className="font-medium text-gray-900 dark:text-white">+{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700 flex justify-between text-xs">
        <span className="text-gray-600 dark:text-gray-400">Venda: {item.sellPrice} moedas</span>
        <span className="text-gray-600 dark:text-gray-400">Compra: {item.buyPrice} moedas</span>
      </div>
    </Card>
  );
};

