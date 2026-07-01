import mongoose, { Schema, Document } from 'mongoose';

export interface IWishlist extends Document {
  userId: mongoose.Types.ObjectId;
  foodIds: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const wishlistSchema = new Schema<IWishlist>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true, unique: true },
    foodIds: [{ type: Schema.Types.ObjectId, ref: 'Food' }],
  },
  { timestamps: true }
);

export default mongoose.model<IWishlist>('Wishlist', wishlistSchema);
