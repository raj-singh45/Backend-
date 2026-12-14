import type { Request, Response, NextFunction } from "express"


export function asyncHandler<T = Record<string, unknown>>(controller: (req: Request<T>, res: Response, next: NextFunction) => Promise<void>) {
    return async function (req: Request<T>, res: Response, next: NextFunction) {
        try {
            await controller(req, res, next)
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" })
        }
    }
}