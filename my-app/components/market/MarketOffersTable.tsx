'use client';

import React from 'react';
import { MarketListing } from '@/types';
import { Button } from '@/components/layouts/Button';
import { formatNumber } from '@/lib/utils';

interface MarketOffersTableProps {
  listings: MarketListing[];
  onBuy: (listing: MarketListing) => void;
  playerGold: number;
}

export const MarketOffersTable: React.FC<MarketOffersTableProps> = ({
  listings,
  onBuy,
  playerGold,
}) => {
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
    <div className="mt-4 overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-800 border-b border-gray-700">
            <th className="text-left py-2 px-4 text-xs font-semibold text-gray-400">Vendedor</th>
            <th className="text-left py-2 px-4 text-xs font-semibold text-gray-400">Quantidade</th>
            <th className="text-left py-2 px-4 text-xs font-semibold text-gray-400">Preço Unit.</th>
            <th className="text-left py-2 px-4 text-xs font-semibold text-gray-400">Total</th>
            <th className="text-left py-2 px-4 text-xs font-semibold text-gray-400">Listado</th>
            <th className="text-center py-2 px-4 text-xs font-semibold text-gray-400">Ação</th>
          </tr>
        </thead>
        <tbody>
          {listings.map((listing) => {
            const totalPrice = listing.price * listing.quantity;
            const canBuy = playerGold >= totalPrice;

            return (
              <tr
                key={listing.id}
                className="border-b border-gray-700 hover:bg-gray-800/50 transition-colors"
              >
                <td className="py-3 px-4">
                  <span className="text-sm text-lime-400 font-semibold">{listing.sellerName}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-white">{listing.quantity}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-yellow-400 font-semibold">
                    {formatNumber(listing.price)} <span className="text-xs text-gray-400">moedas</span>
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-lime-400 font-bold">
                    {formatNumber(totalPrice)} <span className="text-xs text-gray-400">moedas</span>
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-xs text-gray-500">{getTimeAgo(listing.listedAt)}</span>
                </td>
                <td className="py-3 px-4">
                  <Button
                    onClick={() => onBuy(listing)}
                    disabled={!canBuy}
                    size="sm"
                    variant={canBuy ? 'primary' : 'secondary'}
                    className="w-full"
                  >
                    {canBuy ? 'Comprar' : 'Sem recursos'}
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

