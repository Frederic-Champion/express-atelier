import { type Response, type Request, type NextFunction } from "express";

export default function verifierPage(req: Request, res: Response, next: NextFunction) {
  const query = Number(req.query.page);
  if (typeof query !== "number" || Number.isNaN(query) || query === 0) {
    res.status(400).json({ erreur: "pas le bon format" });
    return;
  }
  res.status(200);
  next();
}
