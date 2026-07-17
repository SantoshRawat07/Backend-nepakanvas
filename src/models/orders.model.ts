import { model, Schema } from "mongoose";

export interface IPhotoItem {
    public_id: string;
    url: string;
}

export interface IOrders {
    FullName: string;
    Email: string;
    Size: string;
    Budget: number;
    Deadline: Date;
    Descriptions: string;
    photos: {
        photo: IPhotoItem[]; 
    };
}

const orderSchema = new Schema<IOrders>({
    FullName: { type: String, required: true },
    Email: { type: String, required: true },
    Size: { type: String, required: true },
    Budget: { type: Number, required: true },
    Deadline: { type: Date, required: true },
    Descriptions: { type: String, required: true },
    photos: {
        photo: [
            {
                public_id: { type: String, required: true },
                url: { type: String, required: true },
            }
        ]
    }
});

export const orderModel = model<IOrders>("Orders", orderSchema);