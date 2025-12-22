import mongoose, { Schema } from 'mongoose';

export interface IProfession {
  _id: string;
  name: string;
  description: string;
  icon?: string;
}

const ProfessionSchema = new Schema<IProfession>({
  _id: { type: String, required: true },
  name: { type: String, required: true },
  description: { type: String, default: '' },
  icon: { type: String, default: '' },
}, {
  timestamps: true,
});


// Índices
ProfessionSchema.index({ name: 1 });

export default mongoose.models.Profession || mongoose.model<IProfession>('Profession', ProfessionSchema);

