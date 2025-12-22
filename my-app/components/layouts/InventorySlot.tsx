'use client';

import React from 'react';
import { InventoryItem } from '@/types';
import { Badge } from '@/components/layouts/Badge';
import { Dropdown } from '@/components/layouts/Dropdown';
import { getRarityBgColor } from '@/lib/utils';

interface InventorySlotProps {
  inventoryItem: InventoryItem;
  onUse?: () => void;
  onDestroy?: () => void;
  onViewDetails?: () => void;
  onViewRecipes?: () => void;
  showRecipes?: boolean;
}

export const InventorySlot: React.FC<InventorySlotProps> = ({
  inventoryItem,
  onUse,
  onDestroy,
  onViewDetails,
  onViewRecipes,
  showRecipes = false,
}) => {
  const { item, quantity } = inventoryItem;
  const rarityBg = getRarityBgColor(item.rarity);

  // Get item icon based on type
  const getItemIcon = () => {
    const iconMap: Record<string, string> = {
      weapon: '⚔️',
      helmet: '🪖',
      chestplate: '🛡️',
      leggings: '👖',
      boots: '👢',
      ring: '💍',
      amulet: '🔮',
      shield: '🛡️',
      resource: '📦',
      consumable: '🧪',
      quest: '📜',
    };
    return iconMap[item.type] || '📦';
  };

  const dropdownOptions = [
    ...(showRecipes && onViewRecipes
      ? [{ label: 'Receitas', icon: '📜', onClick: onViewRecipes, variant: 'default' as const }]
      : []),
    ...(onViewDetails
      ? [{ label: 'Visualizar Detalhes', icon: '👁️', onClick: onViewDetails, variant: 'default' as const }]
      : []),
    ...(item.type === 'consumable' && onUse
      ? [{ label: 'Usar', icon: '✨', onClick: onUse, variant: 'default' as const }]
      : []),
    ...(onDestroy
      ? [{ label: 'Destruir', icon: '🗑️', onClick: onDestroy, variant: 'danger' as const }]
      : []),
  ];

  return (
    <div className="relative group">
      <div
        className={`relative bg-gray-800 border-2 rounded-lg p-3 transition-all hover:border-lime-400 ${
          rarityBg.split(' ').find(c => c.startsWith('border')) || 'border-gray-600'
        }`}
      >
        {/* Item Icon/Image */}
        <div className="flex items-center justify-center mb-2">
          {inventoryItem.item.image ? (
            <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center border border-gray-600 overflow-hidden">
              <img 
                src={inventoryItem.item.image} 
                alt={inventoryItem.item.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `<span class="text-4xl">${getItemIcon()}</span>`;
                  }
                }}
              />
            </div>
          ) : (
            <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center border border-gray-600">
              <span className="text-4xl">{getItemIcon()}</span>
            </div>
          )}
        </div>

        {/* Item Name */}
        <div className="text-center mb-1">
          <h4 className="text-xs font-semibold text-white truncate">{item.name}</h4>
        </div>

        {/* Badge and Quantity */}
        <div className="flex items-center justify-between mb-1">
          <Badge rarity={item.rarity} className="text-[8px] px-1 py-0">
            {item.rarity}
          </Badge>
          {item.stackable && quantity > 1 && (
            <span className="text-xs text-lime-400 font-semibold">x{quantity}</span>
          )}
        </div>

        {/* Level */}
        <div className="text-center">
          <span className="text-[10px] text-gray-400">Nv. {item.level}</span>
        </div>

        {/* Dropdown Button */}
        {dropdownOptions.length > 0 && (
          <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Dropdown options={dropdownOptions} position="bottom">
              <button
                className="w-6 h-6 bg-gray-700 hover:bg-gray-600 rounded flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <svg
                  className="w-3 h-3 text-gray-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                  />
                </svg>
              </button>
            </Dropdown>
          </div>
        )}
      </div>
    </div>
  );
};

