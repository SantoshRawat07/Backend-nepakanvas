import { Schema, model, Document } from "mongoose";

// 1. Define the TypeScript interface for your Product document
export interface IProduct extends Document {
    title: string;
    price: number;
    category: string;
    sizes?: string;
    description: string;
    image: {
        public_id: string,
        url: string
    }
}

const productSchema = new Schema<IProduct>(
    {
        title: {
            type: String,
            required: [true, "Product title is required"],
            trim: true,
        },
        price: {
            type: Number,
            required: [true, "Product price is required"],
            min: [0, "Price cannot be negative"],
        },
        category: {
            type: String,
            required: [true, "Product category is required"],
            trim: true,
            lowercase: true,
            index: true,
        },
        sizes: { type: String, trim: true },
        description: { type: String, trim: true },
        image: {
            public_id: String,
            url: String
        }
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

// 3. Export the Model
export const Product = model<IProduct>("Product", productSchema);