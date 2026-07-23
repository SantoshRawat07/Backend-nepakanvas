// models/user.model.ts
import { model, Schema } from "mongoose";
import { IUser, Roles } from "../types/types";

const userSchema = new Schema<IUser>(
  {
    userName: {
      type: String,
      required: function (this: IUser) {
        // only required if NOT a google user
        return !this.isGoogleUser;
      }
    },
    email: {
      type: String,
      unique: true,
      required: true
    },
    password: {
      type: String,
      required: function (this: IUser) {
        // only required if NOT a google user
        return !this.isGoogleUser;
      }
    },
    role: {
      type: String,
      enum: Roles,
      default: Roles.User
    },
    googleId: {
      type: String,
      default: null        // null for normal users
    },
    avatar: {
      type: String,
      default: null
    },
    isGoogleUser: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

export const userModel = model<IUser>("User", userSchema);