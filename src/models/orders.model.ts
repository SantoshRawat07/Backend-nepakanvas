import { model, Schema } from "mongoose";

interface IOrders {
    FullName: string,
    Email: string,
    Size: string,
    Budget: number,
    Deadline: Date,
    Descriptions: string,
    photos: {
        photo1: {
            public_id: string,
            url: string,
        },
        photo2?: {
            public_id: string,
            url: string,
        },
    }
}

const orderSchema = new Schema<IOrders>({
    FullName:{ type: String, required: true },
    Email:{ type: String, required: true },
    Size:{ type: String, required: true },
    Budget:{ type: Number, required: true },
    Deadline:{ type: Date, required: true },
    Descriptions:{ type: String, required: true },
    photos: {
        photo1: {
            public_id: String,
            url: String,
            
        },
        photo2: {
            public_id: String,
            url: String,
        },
    }
})

export const orderModel = model<IOrders>("Orders", orderSchema)