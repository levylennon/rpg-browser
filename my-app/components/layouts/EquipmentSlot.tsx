'use client';

import React from 'react';
import { Item } from '@/types';
import { Badge } from '@/components/layouts/Badge';
import { getRarityBgColor } from '@/lib/utils';

interface EquipmentSlotProps {
  slotKey: string;
  label: string;
  icon: string;
  item?: Item;
  onUnequip?: () => void;
  onClick?: () => void;
  position: 'left' | 'right';
}

export const EquipmentSlot: React.FC<EquipmentSlotProps> = ({
  slotKey,
  label,
  icon,
  item,
  onUnequip,
  onClick,
  position,
}) => {
  const isEmpty = !item;

  return (
    <div
      className={`relative group ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div
        className={`w-10 h-10 md:w-14 md:h-14 flex items-center justify-center rounded-lg border-2 transition-all ${
          isEmpty
            ? 'bg-gray-800 border-gray-600 opacity-60'
            : `${getRarityBgColor(item.rarity)} border-gray-500`
        } ${onClick ? 'hover:border-lime-400 hover:opacity-100' : ''}`}
        title={label}
      >
        {isEmpty ? (
          <span className="text-lg md:text-2xl opacity-50">{icon}</span>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-0.5 md:p-1">
            <span className="text-[10px] md:text-xs">{icon}</span>
            <Badge rarity={item.rarity} className="text-[6px] md:text-[8px] px-0.5 md:px-1 py-0 mt-0.5">
              {item.level}
            </Badge>
          </div>
        )}
      </div>
      
      {/* Tooltip on hover */}
      {item && (
        <div
          className={`absolute ${position === 'left' ? 'right-full mr-2' : 'left-full ml-2'} top-1/2 -translate-y-1/2 z-10 hidden group-hover:block`}
        >
          <div className="bg-gray-900 border border-lime-400 rounded-lg p-2 min-w-[150px] shadow-xl">
            <div className="text-xs font-semibold text-lime-400 mb-1">{item.name}</div>
            <div className="text-[10px] text-gray-400 mb-2">{item.description}</div>
            {item.stats && (
              <div className="space-y-0.5">
                {Object.entries(item.stats).map(([stat, value]) => (
                  <div key={stat} className="text-[10px] flex justify-between">
                    <span className="text-gray-400 capitalize">{stat}:</span>
                    <span className="text-lime-400 font-semibold">+{value}</span>
                  </div>
                ))}
              </div>
            )}
            {onUnequip && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onUnequip();
                }}
                className="mt-2 w-full text-[10px] bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded"
              >
                Desequipar
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

