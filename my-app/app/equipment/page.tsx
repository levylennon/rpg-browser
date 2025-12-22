'use client';

import React, { useState } from 'react';
import { useCharacter } from '@/hooks/useCharacter';
import { CharacterDisplay } from '@/components/layouts/CharacterDisplay';
import { CharacterInfo } from '@/components/layouts/CharacterInfo';
import { Modal } from '@/components/layouts/Modal';
import { useInventory } from '@/hooks/useInventory';
import { getItemsByType } from '@/data/items';
import { ItemCard } from '@/components/layouts/ItemCard';

export default function EquipmentPage() {
  const { character, getTotalStats, unequipItem, equipItem } = useCharacter();
  const { inventory } = useInventory();
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const baseStats = character.stats;
  const totalStats = getTotalStats();

  const handleSlotClick = (slotKey: string) => {
    setSelectedSlot(slotKey);
    setIsModalOpen(true);
  };

  const handleEquip = (item: any) => {
    equipItem(item);
    setIsModalOpen(false);
    setSelectedSlot(null);
  };

  const handleUnequip = (slotKey: string) => {
    unequipItem(slotKey as any);
  };

  // Get available items for the selected slot
  const getAvailableItems = () => {
    if (!selectedSlot) return [];
    return getItemsByType(selectedSlot as any).filter(item => {
      // Check if item is in inventory
      return inventory.items.some(invItem => invItem.item.id === item.id);
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Equipamentos</h1>
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-3 gap-6">
        {/* Center - Character Display with Equipment Slots (First on mobile) */}
        <div className="lg:col-span-2 order-1">
          <div className="bg-gray-900 rounded-lg p-4 md:p-6 border-2 border-lime-500">
            <CharacterDisplay
              character={character}
              onSlotClick={handleSlotClick}
              onUnequip={handleUnequip}
            />
          </div>
        </div>

        {/* Left Side - Character Info and Stats (Second on mobile) */}
        <div className="lg:col-span-1 order-2">
          <CharacterInfo
            character={character}
            baseStats={baseStats}
            totalStats={totalStats}
          />
        </div>
      </div>

      {/* Modal for selecting items */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedSlot(null);
        }}
        title={`Equipar ${selectedSlot || 'Item'}`}
        size="lg"
      >
        <div className="space-y-4">
          {getAvailableItems().length === 0 ? (
            <p className="text-gray-400 text-center py-8">
              Nenhum item disponível para este slot no inventário
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
              {getAvailableItems().map((item) => {
                const invItem = inventory.items.find(inv => inv.item.id === item.id);
                return (
                  <div key={item.id} onClick={() => handleEquip(item)}>
                    <ItemCard
                      item={item}
                      quantity={invItem?.quantity}
                      showStats={true}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}

