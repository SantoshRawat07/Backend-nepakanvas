import { model, Schema } from "mongoose";
import { IUser, Roles } from "../types/types";



const userSchema = new Schema<IUser>({
    userName: String,
    email: { type: String, unique: true },
    password: String,
    role: {
        type:String,
        enum:Roles,
        default:Roles.User
    }
})
export const userModel = model<IUser>("User", userSchema)