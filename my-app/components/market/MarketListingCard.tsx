'use client';

import React from 'react';
import { MarketListing } from '@/types';
import { Badge } from '@/components/layouts/Badge';
import { Button } from '@/components/layouts/Button';
import { getRarityBgColor } from '@/lib/utils';
import { formatNumber } from '@/lib/utils';

interface MarketListingCardProps {
  listing: MarketListing;
  onBuy?: (listing: MarketListing, quantity?: number) => void;
  playerGold?: number;
  canAfford?: boolean;
}

export const MarketListingCard: React.FC<MarketListingCardProps> = ({
  listing,
  onBuy,
  playerGold = 0,
  canAfford = true,
}) => {
  const { item, quantity, price, sellerName, listedAt } = listing;
  const rarityBg = getRarityBgColor(item.rarity);
  const totalPrice = price * quantity;
  const canBuy = canAfford && playerGold >= totalPrice;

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

  // Format time ago
  const getTimeAgo = (date: Date): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (hours > 0) {
      return `${hours}h atrás`;
    }
    return `${minutes}min atrás`;
  };

  return (
    <div
      className={`bg-gray-800 border-2 rounded-lg p-4 transition-all hover:border-lime-400 ${
        rarityBg.split(' ').find(c => c.startsWith('border')) || 'border-gray-600'
      }`}
    >
      {/* Item Icon and Info */}
      <div className="flex items-start gap-3 mb-3">
        <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center border border-gray-600 flex-shrink-0">
          <span className="text-4xl">{getItemIcon()}</span>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-white truncate">{item.name}</h4>
            <Badge rarity={item.rarity} className="text-[8px] px-1 py-0">
              {item.rarity}
            </Badge>
          </div>
          <p className="text-xs text-gray-400 truncate mb-1">{item.description}</p>
          <div className="flex items-center gap-2 text-[10px] text-gray-500">
            <span>Nv. {item.level}</span>
            {item.stackable && <span>• Qtd: {quantity}</span>}
          </div>
        </div>
      </div>

      {/* Stats */}
      {item.stats && (
        <div className="mb-3 pb-3 border-b border-gray-700">
          <div className="grid grid-cols-2 gap-1 text-[10px]">
            {Object.entries(item.stats).map(([stat, value]) => (
              <div key={stat} className="flex justify-between">
                <span className="text-gray-400 capitalize">{stat}:</span>
                <span className="text-lime-400 font-semibold">+{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Seller and Price Info */}
      <div className="space-y-2 mb-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-400">Vendedor:</span>
          <span className="text-lime-400 font-semibold">{sellerName}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-400">Listado:</span>
          <span className="text-gray-500">{getTimeAgo(listedAt)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-400">
            {item.stackable ? 'Preço unitário:' : 'Preço:'}
          </span>
          <span className="text-lg font-bold text-yellow-400">
            {formatNumber(price)} <span className="text-xs">moedas</span>
          </span>
        </div>
        {item.stackable && quantity > 1 && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Total:</span>
            <span className="text-xl font-bold text-lime-400">
              {formatNumber(totalPrice)} <span className="text-xs">moedas</span>
            </span>
          </div>
        )}
      </div>

      {/* Buy Button */}
      <Button
        onClick={() => onBuy?.(listing)}
        disabled={!canBuy}
        className="w-full"
        size="sm"
        variant={canBuy ? 'primary' : 'secondary'}
      >
        {canBuy ? (
          <>
            Comprar {item.stackable && quantity > 1 ? `(${quantity}x)` : ''} - {formatNumber(totalPrice)} moedas
          </>
        ) : (
          <>
            Moedas insuficientes ({formatNumber(playerGold)} / {formatNumber(totalPrice)})
          </>
        )}
      </Button>
    </div>
  );
};

