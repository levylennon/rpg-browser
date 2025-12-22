// Tipos principais do jogo

export type StatType = 'strength' | 'intelligence' | 'agility' | 'wisdom' | 'vitality' | 'chance';

export interface Stats {
  strength: number;
  intelligence: number;
  agility: number;
  wisdom: number;
  vitality: number;
  chance: number;
}

export interface Character {
  id: string;
  name: string;
  level: number;
  experience: number;
  experienceToNext: number;
  stats: Stats;
  health: number;
  maxHealth: number;
  energy: number;
  maxEnergy: number;
  class: CharacterClass;
  equippedItems: EquippedItems;
  professionLevels: Record<ProfessionType, number>;
  professionExperience: Record<ProfessionType, number>;
  gold?: number;
}

export type CharacterClass = 'warrior' | 'mage' | 'rogue' | 'archer' | 'healer';

export interface EquippedItems {
  weapon?: Item;
  helmet?: Item;
  chestplate?: Item;
  leggings?: Item;
  boots?: Item;
  ring?: Item;
  amulet?: Item;
  shield?: Item;
}

export interface Item {
  id: string;
  name: string;
  description: string;
  type: ItemType;
  rarity: Rarity;
  level: number;
  stats?: Partial<Stats>;
  sellPrice: number;
  buyPrice: number;
  image?: string;
  stackable: boolean;
  maxStack?: number;
  recipe?: {
    recipeId: string;
    quantity: number;
  };
}

export interface Resource {
  id: string;
  name: string;
  description: string;
  image?: string;
  level: number;
  sellPrice: number;
  buyPrice: number;
}

export type ItemType = 
  | 'weapon' 
  | 'helmet' 
  | 'chestplate' 
  | 'leggings' 
  | 'boots' 
  | 'ring' 
  | 'amulet' 
  | 'shield'
  | 'resource'
  | 'consumable'
  | 'quest';

export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export interface InventoryItem {
  item: Item;
  quantity: number;
}

export interface Inventory {
  items: InventoryItem[];
  maxSlots: number;
}

export type ProfessionType = 'alchemist' | 'blacksmith' | 'jeweler' | 'tailor' | 'carpenter' | 'farmer';

export interface Profession {
  _id: string;
  name: string;
  description: string;
  icon?: string;
}

export interface CraftRecipe {
  id: string;
  name: string;
  profession: ProfessionType;
  professionLevel: number;
  resultItemId: string; // ID do item resultante
  ingredients: CraftIngredient[];
  experience: number;
  time: number; // em segundos
}

export interface CraftIngredient {
  itemId: string;
  quantity: number;
}

export interface Enemy {
  id: string;
  name: string;
  level: number;
  stats: Stats;
  health: number;
  maxHealth: number;
  image?: string;
  rewards: {
    experience: number;
    gold: number;
    loot?: { itemId: string; chance: number }[];
  };
}

export interface Battle {
  id: string;
  enemy: Enemy;
  playerHealth: number;
  enemyHealth: number;
  turn: 'player' | 'enemy';
  status: 'active' | 'victory' | 'defeat' | 'fled';
}

export interface Quest {
  id: string;
  name: string;
  description: string;
  type: 'kill' | 'collect' | 'craft' | 'explore';
  target?: {
    enemyId?: string;
    itemId?: string;
    quantity: number;
  };
  rewards: {
    experience: number;
    gold: number;
    items?: { itemId: string; quantity: number }[];
  };
  completed: boolean;
}

export interface MarketListing {
  id: string;
  item: Item;
  quantity: number;
  price: number;
  sellerName: string;
  sellerId: string;
  listedAt: Date;
}
