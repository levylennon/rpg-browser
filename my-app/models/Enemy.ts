import mongoose, { Schema, Document } from 'mongoose';
import { Enemy } from '@/types';

export interface IEnemy extends Omit<Enemy, 'id'>, Document {
  _id: string;
}

const StatsSchema = new Schema({
  strength: { type: Number, required: true, default: 0 },
  intelligence: { type: Number, required: true, default: 0 },
  agility: { type: Number, required: true, default: 0 },
  wisdom: { type: Number, required: true, default: 0 },
  vitality: { type: Number, required: true, default: 0 },
  chance: { type: Number, required: true, default: 0 },
}, { _id: false });

const LootSchema = new Schema({
  itemId: { type: String, required: true },
  chance: { type: Number, required: true, min: 0, max: 1 },
}, { _id: false });

const RewardsSchema = new Schema({
  experience: { type: Number, required: true, default: 0 },
  gold: { type: Number, required: true, default: 0 },
  loot: { type: [LootSchema], default: [] },
}, { _id: false });

const EnemySchema = new Schema<IEnemy>({
  name: { type: String, required: true },
  level: { type: Number, required: true, default: 1 },
  stats: { type: StatsSchema, required: true },
  health: { type: Number, required: true, default: 0 },
  maxHealth: { type: Number, required: true, default: 0 },
  image: { type: String, default: '' },
  rewards: { type: RewardsSchema, required: true },
}, {
  timestamps: true,
});

// Índices
EnemySchema.index({ level: 1 });

export default mongoose.models.Enemy || mongoose.model<IEnemy>('Enemy', EnemySchema);

