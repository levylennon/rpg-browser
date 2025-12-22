import mongoose, { Schema, Document } from 'mongoose';

export interface IResource extends Document {
  _id: string;
  name: string;
  description: string;
  image?: string;
  level: number;
  sellPrice: number;
  buyPrice: number;
}

const ResourceSchema = new Schema<IResource>({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  level: { type: Number, required: true, default: 1 },
  sellPrice: { type: Number, required: true, default: 0 },
  buyPrice: { type: Number, required: true, default: 0 },
}, {
  timestamps: true,
});

// Índices
ResourceSchema.index({ rarity: 1 });
ResourceSchema.index({ name: 1 });

export default mongoose.models.Resource || mongoose.model<IResource>('Resource', ResourceSchema);

