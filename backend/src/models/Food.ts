import mongoose, { Schema, Document } from 'mongoose';

export interface IFood extends Document {
  restaurantId: mongoose.Types.ObjectId;
  name: string;
  description: string;
  price: number;
  category: string;
  subCategory?: string;
  image?: string;
  isVeg: boolean;
  preparationTime: number;
  rating: number;
  totalReviews: number;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const foodSchema = new Schema<IFood>(
  {
    restaurantId: { type: Schema.Types.ObjectId, ref: 'Restaurant', required: true, index: true },
    name: { type: String, required: true, index: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true, index: true },
    subCategory: String,
    image: String,
    isVeg: { type: Boolean, default: false },
    preparationTime: { type: Number, default: 30 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    totalReviews: { type: Number, default: 0 },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

foodSchema.index({ restaurantId: 1, category: 1 });
foodSchema.index({ name: 'text', description: 'text' });

export default mongoose.model<IFood>('Food', foodSchema);
