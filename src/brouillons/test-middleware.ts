import { type NextFunction, type Request, type Response } from "express"

export default function ceciEstUnTest(req: Request, res: Response, next: NextFunction) {
  req.lapin = "la couleur Rouge";
  console.log('ceci est un lapin de', req.lapin)
  next();
}