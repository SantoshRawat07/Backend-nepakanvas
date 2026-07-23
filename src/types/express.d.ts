import "express";
import { IUser } from "./types";
import { Types } from "mongoose";

declare global {
  namespace Express {
    interface User extends IUser {
      _id: Types.ObjectId;
    }

    interface Request {
      user?: (IUser & { _id: Types.ObjectId }) | undefined;
    }
  }
}

export {};