'use client';

import React from 'react';
import { Character } from '@/types';
import { EquipmentSlot } from './EquipmentSlot';

interface CharacterDisplayProps {
  character: Character;
  onSlotClick?: (slotKey: string) => void;
  onUnequip?: (slotKey: string) => void;
}

const leftSlots = [
  { key: 'amulet', label: 'Amuleto', icon: '🔮', order: 1 },
  { key: 'ring', label: 'Anel', icon: '💍', order: 2 },
  { key: 'boots', label: 'Botas', icon: '👢', order: 3 },
  { key: 'shield', label: 'Escudo', icon: '🛡️', order: 4 },
  
] as const;

const rightSlots = [
  { key: 'helmet', label: 'Capacete', icon: '🪖', order: 1 },
  { key: 'weapon', label: 'Arma', icon: '⚔️', order: 2 },
  { key: 'ring', label: 'Anel', icon: '💍', order: 3 },
] as const;


export const CharacterDisplay: React.FC<CharacterDisplayProps> = ({
  character,
  onSlotClick,
  onUnequip,
}) => {
  // Get equipped items
  const getEquippedItem = (slotKey: string) => {
    return character.equippedItems[slotKey as keyof typeof character.equippedItems];
  };

  return (
    <div className="relative flex items-center justify-center min-h-[300px] md:min-h-[400px] lg:min-h-[500px]">
      {/* Left Side Slots */}
      <div className="absolute left-0 md:left-2 top-1/2 -translate-y-1/2 flex flex-col gap-2 md:gap-3">
        {leftSlots.map((slot) => {
          const item = getEquippedItem(slot.key);
          // Handle ring slot (can have 2 rings)
          const isRing = slot.key === 'ring';
          const ringItems = isRing ? [
            character.equippedItems.ring,
            undefined, // Second ring slot would go here
          ].filter(Boolean) : [item];

          if (isRing) {
            return (
              <div key={slot.key} className="flex flex-col gap-1">
                {ringItems.map((ringItem, idx) => (
                  <EquipmentSlot
                    key={`${slot.key}-${idx}`}
                    slotKey={`${slot.key}-${idx}`}
                    label={slot.label}
                    icon={slot.icon}
                    item={ringItem}
                    position="left"
                    onClick={() => onSlotClick?.(slot.key)}
                    onUnequip={ringItem ? () => onUnequip?.(slot.key) : undefined}
                  />
                ))}
              </div>
            );
          }

          return (
            <EquipmentSlot
              key={slot.key}
              slotKey={slot.key}
              label={slot.label}
              icon={slot.icon}
              item={item}
              position="left"
              onClick={() => onSlotClick?.(slot.key)}
              onUnequip={item ? () => onUnequip?.(slot.key) : undefined}
            />
          );
        })}
      </div>

      {/* Center - Character */}
      <div className="relative z-10">
        <div className="bg-gray-800 rounded-lg p-4 md:p-8 border-2 border-lime-500">
          <div className="text-center mb-3 md:mb-4">
            <div className="text-xs md:text-sm text-lime-400 font-semibold mb-1 md:mb-2">
              Nível {character.level}
            </div>
            <div className="text-base md:text-lg font-bold text-white mb-1">{character.name}</div>
            <div className="text-[10px] md:text-xs text-gray-400 capitalize">{character.class}</div>
          </div>
          
          {/* Character Avatar Placeholder */}
          <div className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 mx-auto bg-gray-700 rounded-lg flex items-center justify-center border-2 border-gray-600">
            <span className="text-4xl md:text-6xl lg:text-7xl">🧙</span>
          </div>

          {/* Center Slots (Top, Bottom, Side) */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2">
            <EquipmentSlot
              slotKey="chestplate"
              label="Peitoral"
              icon="🛡️"
              item={getEquippedItem('chestplate')}
              position="right"
              onClick={() => onSlotClick?.('chestplate')}
              onUnequip={getEquippedItem('chestplate') ? () => onUnequip?.('chestplate') : undefined}
            />
          </div>
          
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
            <EquipmentSlot
              slotKey="leggings"
              label="Calças"
              icon="👖"
              item={getEquippedItem('leggings')}
              position="right"
              onClick={() => onSlotClick?.('leggings')}
              onUnequip={getEquippedItem('leggings') ? () => onUnequip?.('leggings') : undefined}
            />
          </div>
        </div>
      </div>

      {/* Right Side Slots */}
      <div className="absolute right-0 md:right-2 top-1/2 -translate-y-1/2 flex flex-col gap-2 md:gap-3">
        {rightSlots.map((slot) => {
          const item = getEquippedItem(slot.key);
          const isRing = slot.key === 'ring';
          
          if (isRing) {
            // Second ring slot
            return (
              <EquipmentSlot
                key={`${slot.key}-2`}
                slotKey={`${slot.key}-2`}
                label={slot.label}
                icon={slot.icon}
                item={undefined} // Second ring not implemented yet
                position="right"
                onClick={() => onSlotClick?.(slot.key)}
              />
            );
          }

          return (
            <EquipmentSlot
              key={slot.key}
              slotKey={slot.key}
              label={slot.label}
              icon={slot.icon}
              item={item}
              position="right"
              onClick={() => onSlotClick?.(slot.key)}
              onUnequip={item ? () => onUnequip?.(slot.key) : undefined}
            />
          );
        })}
      </div>

      {/* Shield Slot (Side) */}
      {getEquippedItem('shield') && (
        <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 top-0">
          <EquipmentSlot
            slotKey="shield"
            label="Escudo"
            icon="🛡️"
            item={getEquippedItem('shield')}
            position="right"
            onClick={() => onSlotClick?.('shield')}
            onUnequip={() => onUnequip?.('shield')}
          />
        </div>
      )}
    </div>
  );
};

