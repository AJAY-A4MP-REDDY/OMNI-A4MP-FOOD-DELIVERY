import mongoose, { Schema, Document } from 'mongoose';

export interface IDeliveryPartner extends Document {
  userId: mongoose.Types.ObjectId;
  vehicleType: 'bike' | 'car' | 'bicycle';
  vehicleNumber: string;
  licenseNumber: string;
  isVerified: boolean;
  currentLocation?: {
    lat: number;
    lng: number;
  };
  isOnline: boolean;
  acceptedOrders: mongoose.Types.ObjectId[];
  rating: number;
  totalDeliveries: number;
  bankDetails?: {
    accountName: string;
    accountNumber: string;
    ifscCode: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const deliveryPartnerSchema = new Schema<IDeliveryPartner>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    vehicleType: {
      type: String,
      enum: ['bike', 'car', 'bicycle'],
      required: true,
    },
    vehicleNumber: { type: String, required: true, unique: true },
    licenseNumber: { type: String, required: true, unique: true },
    isVerified: { type: Boolean, default: false },
    currentLocation: {
      lat: Number,
      lng: Number,
    },
    isOnline: { type: Boolean, default: false },
    acceptedOrders: [{ type: Schema.Types.ObjectId, ref: 'Order' }],
    rating: { type: Number, default: 0, min: 0, max: 5 },
    totalDeliveries: { type: Number, default: 0 },
    bankDetails: {
      accountName: String,
      accountNumber: String,
      ifscCode: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IDeliveryPartner>('DeliveryPartner', deliveryPartnerSchema);
