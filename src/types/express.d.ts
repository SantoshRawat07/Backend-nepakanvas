import "express";
import { Roles } from "../middleware/auth.middleware";

declare global {
  namespace Express {
    interface Request {
     user: { _id: string } | null;
    }
      };
    }
  

export {};