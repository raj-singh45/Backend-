import type { Response } from "express"


export default function sendResponse<T extends unknown>(res: Response, statusCode: number, message: string, data?: T) :void{
    res.status(statusCode).json({
        message,
        data
    })
}