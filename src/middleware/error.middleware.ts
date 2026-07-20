import { ErrorRequestHandler, NextFunction, Request, Response } from "express"
import AppError from "../utils/AppErr"
import z, { ZodError } from "zod"
import { MulterError } from "multer"

const ErrorMiddleware = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction

) => {

    if (err instanceof ZodError) {
        return res.status(400).json({
            success: false,
            error: z.flattenError(err).fieldErrors
        })
    }

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            success: false,
            message:err.message,
            error: err.errors
        })
    }

    if (err instanceof MulterError) {
        return res.status(500).json({
            message: err.message,
            success: false,
            error: err.field
        })
    }

    console.log(err)

    return res.status(500).json({
        message: "Intenal Server Error",
        success: false,
        error: err.message
    })
}

export default ErrorMiddleware