import { Schema, model, Document } from "mongoose";

export interface IPaymentSettings extends Document {
    qrCode: { public_id: string; url: string };
    instructions: string;
}

const paymentSettingsSchema = new Schema<IPaymentSettings>(
    {
        qrCode: { public_id: String, url: String },
        instructions: { type: String, default: "" },
    },
    { timestamps: true, versionKey: false }
);

export const PaymentSettings = model<IPaymentSettings>("PaymentSettings", paymentSettingsSchema);