import { Schema, model, Document } from "mongoose";

export interface ICheckoutItem {
    productId: string;
    title: string;
    price: number;
    qty: number;
}

export interface ICheckoutOrder extends Document {
    fullName: string;
    phone: string;
    email: string;
    address: string;
    notes?: string;
    items: ICheckoutItem[];
    subtotal: number;
    couponCode?: string;
    discountAmount: number;
    totalAmount: number;
    paymentImage: { public_id: string; url: string };
    status: "new" | "in-progress" | "completed";
    paymentConfirmed: boolean;
    invalidPayment: boolean;
    paymentNotReceived: boolean;
    deliveryStatus: "pending" | "packed" | "delivered" | "ordercancelled";
}

const checkoutOrderSchema = new Schema<ICheckoutOrder>(
    {
        fullName: { type: String, required: true, trim: true },
        phone: { type: String, required: true, trim: true },
        email: { type: String, required: true, trim: true },
        address: { type: String, required: true, trim: true },
        notes: { type: String, trim: true },
        items: [
            {
                productId: { type: String, required: true },
                title: { type: String, required: true },
                price: { type: Number, required: true },
                qty: { type: Number, required: true, default: 1 },
            },
        ],
        subtotal: { type: Number, required: true },
        couponCode: { type: String, trim: true, uppercase: true },
        discountAmount: { type: Number, default: 0 },
        totalAmount: { type: Number, required: true },
        paymentImage: { public_id: String, url: String },
        status: { type: String, enum: ["new", "in-progress", "completed"], default: "new" },
        paymentConfirmed: { type: Boolean, default: false },
        invalidPayment: { type: Boolean, default: false },
        paymentNotReceived: { type: Boolean, default: false },
        deliveryStatus: {
            type: String,
            enum: ["pending", "packed", "delivered", "ordercancelled"],
            default: "pending",
        },
    },
    { timestamps: true, versionKey: false }
);

export const CheckoutOrder = model<ICheckoutOrder>("CheckoutOrder", checkoutOrderSchema);