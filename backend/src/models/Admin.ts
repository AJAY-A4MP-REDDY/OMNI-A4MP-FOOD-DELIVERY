import mongoose, { Schema, Document } from 'mongoose';

export interface IAdmin extends Document {
  userId: mongoose.Types.ObjectId;
  permissions: string[];
  createdAt: Date;
  updatedAt: Date;
}

const adminSchema = new Schema<IAdmin>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    permissions: [
      {
        type: String,
        enum: [
          'manage_users',
          'manage_restaurants',
          'manage_delivery',
          'manage_orders',
          'manage_coupons',
          'view_analytics',
          'manage_banners',
          'manage_categories',
        ],
        default: 'view_analytics',
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model<IAdmin>('Admin', adminSchema);
