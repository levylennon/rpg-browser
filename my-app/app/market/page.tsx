'use client';

import React, { useState, useMemo } from 'react';
import { useCharacter } from '@/hooks/useCharacter';
import { useInventory } from '@/hooks/useInventory';
import { getMarketListings, getMarketListingsByItemType } from '@/data/market';
import { Card } from '@/components/ui/Card';
import { MarketItemGroup } from '@/components/game/MarketItemGroup';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { MarketListing } from '@/types';
import { formatNumber } from '@/lib/utils';

type FilterType = 'all' | 'weapon' | 'helmet' | 'chestplate' | 'leggings' | 'boots' | 'ring' | 'amulet' | 'shield' | 'resource' | 'consumable';
type SortType = 'price-asc' | 'price-desc' | 'recent' | 'name';

interface GroupedListing {
  itemId: string;
  item: MarketListing['item'];
  listings: MarketListing[];
}

export default function MarketPage() {
  const { character, setCharacter } = useCharacter();
  const { addItem } = useInventory();
  const [filter, setFilter] = useState<FilterType>('all');
  const [sort, setSort] = useState<SortType>('price-asc');
  const [selectedListing, setSelectedListing] = useState<MarketListing | null>(null);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  const playerGold = character.gold || 0;

  // Get filtered, grouped and sorted listings
  const groupedListings = useMemo(() => {
    let listings = filter === 'all' 
      ? getMarketListings() 
      : getMarketListingsByItemType(filter);

    // Group by item ID
    const grouped = new Map<string, MarketListing[]>();
    listings.forEach(listing => {
      const itemId = listing.item.id;
      if (!grouped.has(itemId)) {
        grouped.set(itemId, []);
      }
      grouped.get(itemId)!.push(listing);
    });

    // Convert to array and sort groups
    const groupedArray: GroupedListing[] = Array.from(grouped.entries()).map(([itemId, listings]) => ({
      itemId,
      item: listings[0].item,
      listings: listings.sort((a, b) => {
        switch (sort) {
          case 'price-asc':
            return a.price - b.price;
          case 'price-desc':
            return b.price - a.price;
          case 'recent':
            return b.listedAt.getTime() - a.listedAt.getTime();
          default:
            return 0;
        }
      }),
    }));

    // Sort groups
    groupedArray.sort((a, b) => {
      switch (sort) {
        case 'price-asc':
          const minPriceA = Math.min(...a.listings.map(l => l.price));
          const minPriceB = Math.min(...b.listings.map(l => l.price));
          return minPriceA - minPriceB;
        case 'price-desc':
          const maxPriceA = Math.max(...a.listings.map(l => l.price));
          const maxPriceB = Math.max(...b.listings.map(l => l.price));
          return maxPriceB - maxPriceA;
        case 'recent':
          const recentA = Math.max(...a.listings.map(l => l.listedAt.getTime()));
          const recentB = Math.max(...b.listings.map(l => l.listedAt.getTime()));
          return recentB - recentA;
        case 'name':
          return a.item.name.localeCompare(b.item.name);
        default:
          return 0;
      }
    });

    return groupedArray;
  }, [filter, sort]);

  const handleBuyClick = (listing: MarketListing) => {
    setSelectedListing(listing);
    setIsConfirmModalOpen(true);
  };

  const handleConfirmBuy = () => {
    if (!selectedListing) return;

    const totalPrice = selectedListing.price * selectedListing.quantity;

    if (playerGold >= totalPrice) {
      // Deduct gold
      setCharacter({
        ...character,
        gold: (character.gold || 0) - totalPrice,
      });

      // Add item to inventory
      addItem(selectedListing.item, selectedListing.quantity);

      setIsConfirmModalOpen(false);
      setSelectedListing(null);
      
      alert(`Você comprou ${selectedListing.quantity > 1 ? `${selectedListing.quantity}x ` : ''}${selectedListing.item.name} por ${formatNumber(totalPrice)} moedas!`);
    }
  };

  const filterOptions: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'Todos' },
    { value: 'weapon', label: 'Armas' },
    { value: 'helmet', label: 'Capacetes' },
    { value: 'chestplate', label: 'Peitorais' },
    { value: 'leggings', label: 'Calças' },
    { value: 'boots', label: 'Botas' },
    { value: 'ring', label: 'Anéis' },
    { value: 'amulet', label: 'Amuletos' },
    { value: 'shield', label: 'Escudos' },
    { value: 'resource', label: 'Recursos' },
    { value: 'consumable', label: 'Consumíveis' },
  ];

  const sortOptions: { value: SortType; label: string }[] = [
    { value: 'price-asc', label: 'Preço: Menor' },
    { value: 'price-desc', label: 'Preço: Maior' },
    { value: 'recent', label: 'Mais Recente' },
    { value: 'name', label: 'Nome A-Z' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Mercado Global</h1>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-400">
            Seus recursos:
          </div>
          <div className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg border border-lime-500">
            <span className="text-yellow-400 text-xl">🪙</span>
            <span className="text-lg font-bold text-yellow-400">
              {formatNumber(playerGold)} moedas
            </span>
          </div>
        </div>
      </div>

      {/* Filters and Sort */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Filtrar por tipo:
            </label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as FilterType)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-lime-400"
            >
              {filterOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Ordenar por:
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortType)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-lime-400"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Listings */}
      {groupedListings.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-400">Nenhum item encontrado nesta categoria</p>
          </div>
        </Card>
      ) : (
        <>
          <div className="text-sm text-gray-400 mb-2">
            {groupedListings.length} {groupedListings.length === 1 ? 'item único encontrado' : 'itens únicos encontrados'}
            {' • '}
            {groupedListings.reduce((sum, group) => sum + group.listings.length, 0)} ofertas totais
          </div>
          <div className="space-y-4">
            {groupedListings.map((group) => (
              <MarketItemGroup
                key={group.itemId}
                itemId={group.itemId}
                itemName={group.item.name}
                itemDescription={group.item.description}
                itemType={group.item.type}
                itemRarity={group.item.rarity}
                itemLevel={group.item.level}
                itemStats={group.item.stats}
                listings={group.listings}
                onBuy={handleBuyClick}
                playerGold={playerGold}
              />
            ))}
          </div>
        </>
      )}

      {/* Confirm Purchase Modal */}
      <Modal
        isOpen={isConfirmModalOpen}
        onClose={() => {
          setIsConfirmModalOpen(false);
          setSelectedListing(null);
        }}
        title="Confirmar Compra"
        size="md"
      >
        {selectedListing && (
          <div className="space-y-4">
            <div>
              <p className="text-gray-400 mb-2">
                Você está prestes a comprar:
              </p>
              <div className="bg-gray-800 rounded-lg p-3 border border-gray-700">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">
                    {selectedListing.item.type === 'weapon' ? '⚔️' :
                     selectedListing.item.type === 'helmet' ? '🪖' :
                     selectedListing.item.type === 'resource' ? '📦' :
                     selectedListing.item.type === 'consumable' ? '🧪' : '📦'}
                  </span>
                  <div>
                    <h4 className="font-semibold text-white">
                      {selectedListing.item.name}
                      {selectedListing.quantity > 1 && ` x${selectedListing.quantity}`}
                    </h4>
                    <p className="text-xs text-gray-400">{selectedListing.item.description}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-700 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Vendedor:</span>
                <span className="text-lime-400 font-semibold">{selectedListing.sellerName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Preço unitário:</span>
                <span className="text-white">{formatNumber(selectedListing.price)} moedas</span>
              </div>
              {selectedListing.quantity > 1 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Quantidade:</span>
                  <span className="text-white">{selectedListing.quantity}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold border-t border-gray-700 pt-2">
                <span className="text-gray-300">Total:</span>
                <span className="text-lime-400">
                  {formatNumber(selectedListing.price * selectedListing.quantity)} moedas
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Seus recursos:</span>
                <span className={playerGold >= selectedListing.price * selectedListing.quantity ? 'text-lime-400' : 'text-red-400'}>
                  {formatNumber(playerGold)} moedas
                </span>
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setIsConfirmModalOpen(false);
                  setSelectedListing(null);
                }}
                className="flex-1"
              >
                Cancelar
              </Button>
              <Button
                onClick={handleConfirmBuy}
                disabled={playerGold < selectedListing.price * selectedListing.quantity}
                className="flex-1"
              >
                Confirmar Compra
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

