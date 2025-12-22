import mongoose, { Schema, Document } from 'mongoose';

export interface IItem {
  _id: string;
  name: string;
  description: string;
  type: string;
  rarity: string;
  level: number;
  stats: {
    strength: number;
    intelligence: number;
    agility: number;
    wisdom: number;
    vitality: number;
    chance: number;
  };
  sellPrice: number;
  buyPrice: number;
  image: string;
  stackable: boolean;
  maxStack: number;
  recipe?: {
    recipeId: string;
    quantity: number;
  };
}

const StatsSchema = new Schema({
  strength: { type: Number, default: 0 },
  intelligence: { type: Number, default: 0 },
  agility: { type: Number, default: 0 },
  wisdom: { type: Number, default: 0 },
  vitality: { type: Number, default: 0 },
  chance: { type: Number, default: 0 },
}, { _id: false });

const RecipeRequirementSchema = new Schema({
  recipeId: { type: String, required: true }, // ID da receita (referência ao Recipe)
  quantity: { type: Number, required: true, min: 1 }, // Quantidade necessária
}, { _id: false });

const ItemSchema = new Schema<IItem>({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  type: {
    type: String,
    required: true,
    enum: ['weapon', 'helmet', 'chestplate', 'leggings', 'boots', 'ring', 'amulet', 'shield', 'resource', 'consumable', 'quest'],
  },
  rarity: {
    type: String,
    required: true,
    enum: ['common', 'uncommon', 'rare', 'epic', 'legendary'],
  },
  level: { type: Number, required: true, default: 1 },
  stats: { type: StatsSchema, default: {} },
  sellPrice: { type: Number, required: true, default: 0 },
  buyPrice: { type: Number, required: true, default: 0 },
  image: { type: String, default: '' },
  stackable: { type: Boolean, default: false },
  maxStack: { type: Number, default: undefined },
  recipe: { type: RecipeRequirementSchema, default: undefined }, // Receita para craftar este item
}, {
  timestamps: true,
});

// Índices
ItemSchema.index({ type: 1 });
ItemSchema.index({ rarity: 1 });
ItemSchema.index({ level: 1 });

export default mongoose.models.Item || mongoose.model<IItem>('Item', ItemSchema);

