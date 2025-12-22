'use client';

import React, { useState } from 'react';
import { MarketListing } from '@/types';
import { Badge } from '@/components/layouts/Badge';
import { MarketOffersTable } from './MarketOffersTable';
import { getRarityBgColor, formatNumber } from '@/lib/utils';

interface MarketItemGroupProps {
  itemId: string;
  itemName: string;
  itemDescription: string;
  itemType: string;
  itemRarity: string;
  itemLevel: number;
  itemStats?: any;
  listings: MarketListing[];
  onBuy: (listing: MarketListing) => void;
  playerGold: number;
}

export const MarketItemGroup: React.FC<MarketItemGroupProps> = ({
  itemId,
  itemName,
  itemDescription,
  itemType,
  itemRarity,
  itemLevel,
  itemStats,
  listings,
  onBuy,
  playerGold,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const rarityBg = getRarityBgColor(itemRarity);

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
    return iconMap[itemType] || '📦';
  };

  // Calculate price range
  const prices = listings.map(l => l.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const totalQuantity = listings.reduce((sum, l) => sum + l.quantity, 0);
  const hasMultipleOffers = listings.length > 1;

  return (
    <div
      className={`bg-gray-800 border-2 rounded-lg transition-all hover:border-lime-400 ${
        rarityBg.split(' ').find(c => c.startsWith('border')) || 'border-gray-600'
      } ${isExpanded ? 'border-lime-400' : ''}`}
    >
      {/* Item Header - Clickable */}
      <div
        className="p-4 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start gap-3">
          <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center border border-gray-600 flex-shrink-0">
            <span className="text-4xl">{getItemIcon()}</span>
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-white truncate">{itemName}</h4>
              <Badge rarity={itemRarity as any} className="text-[8px] px-1 py-0">
                {itemRarity}
              </Badge>
              {hasMultipleOffers && (
                <Badge variant="info" className="text-[8px] px-1 py-0">
                  {listings.length} ofertas
                </Badge>
              )}
            </div>
            <p className="text-xs text-gray-400 truncate mb-1">{itemDescription}</p>
            <div className="flex items-center gap-4 text-[10px] text-gray-500">
              <span>Nv. {itemLevel}</span>
              {hasMultipleOffers && (
                <>
                  <span>• {totalQuantity} disponível</span>
                  <span>• Preço: {minPrice === maxPrice ? formatNumber(minPrice) : `${formatNumber(minPrice)} - ${formatNumber(maxPrice)}`} moedas</span>
                </>
              )}
            </div>
          </div>

          {/* Expand/Collapse Icon */}
          <div className="flex-shrink-0">
            <svg
              className={`w-5 h-5 text-lime-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* Stats Preview */}
        {itemStats && Object.keys(itemStats).length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-700">
            <div className="grid grid-cols-3 gap-1 text-[10px]">
              {Object.entries(itemStats).slice(0, 3).map(([stat, value]) => (
                <div key={stat} className="flex justify-between">
                  <span className="text-gray-400 capitalize">{stat}:</span>
                  <span className="text-lime-400 font-semibold">+{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Expanded Offers Table */}
      {isExpanded && (
        <div className="border-t border-gray-700 p-4">
          <div className="mb-2 text-sm text-gray-400">
            {listings.length} {listings.length === 1 ? 'oferta disponível' : 'ofertas disponíveis'}
          </div>
          <MarketOffersTable
            listings={listings}
            onBuy={onBuy}
            playerGold={playerGold}
          />
        </div>
      )}
    </div>
  );
};

