import type { NextFunction, Request, Response } from "express";
import z, { ZodObject } from "zod";

const validateBody = (schema: ZodObject) =>
    (req: Request, res: Response, next: NextFunction) => {

        const result = schema.safeParse(req.body)
        if (!result.success) {
            return next(result.error)
        }
        Object.assign(req.body, result.data);
        return next()
    }

export default validateBody