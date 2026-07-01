import mongoose, { Schema, Document } from 'mongoose';

export interface IRestaurant extends Document {
  ownerId: mongoose.Types.ObjectId;
  name: string;
  description: string;
  cuisines: string[];
  logo?: string;
  banner?: string;
  address: {
    street: string;
    city: string;
    state: string;
    pincode: string;
    lat: number;
    lng: number;
  };
  rating: number;
  totalReviews: number;
  operatingHours: {
    day: string;
    open: string;
    close: string;
    closed: boolean;
  }[];
  deliveryCharge: number;
  deliveryTime: number;
  minOrderValue: number;
  isApproved: boolean;
  isActive: boolean;
  bankDetails?: {
    accountName: string;
    accountNumber: string;
    ifscCode: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const restaurantSchema = new Schema<IRestaurant>(
  {
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, index: true },
    description: { type: String, required: true },
    cuisines: [String],
    logo: String,
    banner: String,
    address: {
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    totalReviews: { type: Number, default: 0 },
    operatingHours: [
      {
        day: String,
        open: String,
        close: String,
        closed: { type: Boolean, default: false },
      },
    ],
    deliveryCharge: { type: Number, default: 30 },
    deliveryTime: { type: Number, default: 30 },
    minOrderValue: { type: Number, default: 100 },
    isApproved: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    bankDetails: {
      accountName: String,
      accountNumber: String,
      ifscCode: String,
    },
  },
  { timestamps: true }
);

restaurantSchema.index({ 'address.lat': 1, 'address.lng': 1 });

export default mongoose.model<IRestaurant>('Restaurant', restaurantSchema);
