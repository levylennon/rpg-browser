import mongoose, { Schema, Document } from 'mongoose';
import { CraftRecipe } from '@/types';

export interface IRecipe extends Omit<CraftRecipe, 'id' | 'resultItem'>, Document {
  _id: string;
  resultItemId: string; // Referência ao Item
  resultItem?: any; // Populado virtualmente
}

const CraftIngredientSchema = new Schema({
  itemId: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
}, { _id: false });

const RecipeSchema = new Schema<IRecipe>({
  name: { type: String, required: true },
  profession: {
    type: String,
    required: true,
    enum: ['alchemist', 'blacksmith', 'jeweler', 'tailor', 'carpenter', 'farmer'],
  },
  professionLevel: { type: Number, required: true, default: 1 },
  resultItemId: { type: String, required: true },
  ingredients: { type: [CraftIngredientSchema], required: true, default: [] },
  experience: { type: Number, required: true, default: 0 },
  time: { type: Number, required: true, default: 0 }, // em segundos
}, {
  timestamps: true,
});

// Índices
RecipeSchema.index({ profession: 1 });
RecipeSchema.index({ professionLevel: 1 });
RecipeSchema.index({ resultItemId: 1 });

export default mongoose.models.Recipe || mongoose.model<IRecipe>('Recipe', RecipeSchema);

