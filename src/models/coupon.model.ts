import { Schema, model, Document } from "mongoose";

export interface ICoupon extends Document {
    code: string;
    discountType: "percentage" | "flat";
    discountValue: number;
    isActive: boolean;
    expiresAt?: Date;
    minOrderAmount?: number;
    usageLimit?: number;
    usedCount: number;
}

const couponSchema = new Schema<ICoupon>(
    {
        code: { type: String, required: true, unique: true, trim: true, uppercase: true, index: true },
        discountType: { type: String, enum: ["percentage", "flat"], required: true },
        discountValue: { type: Number, required: true, min: 0 },
        isActive: { type: Boolean, default: true },
        expiresAt: { type: Date },
        minOrderAmount: { type: Number, default: 0 },
        usageLimit: { type: Number },
        usedCount: { type: Number, default: 0 },
    },
    { timestamps: true, versionKey: false }
);

export const Coupon = model<ICoupon>("Coupon", couponSchema);