import { Request, Response, NextFunction } from 'express'

export const notFoundHandler = (req: Request, res: Response) =>
  res.status(404).json({ success: false, message: `Route ${req.url} not found` })

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error(err)
  res.status(500).json({ success: false, message: err.message })
}