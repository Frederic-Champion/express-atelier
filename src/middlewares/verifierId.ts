import { type NextFunction, type Request, type Response } from "express";
// Verifie si /:id est bien un nombre.

export function verifierId(req: Request, res: Response, next: NextFunction) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).send({ erreur: "format donnée inattendu" });
    return;
  }
  next();
}