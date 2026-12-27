import { type NextFunction, type Request, type Response } from "express";

export function gererErreurs(err: Error & { status?: number }, req: Request, res: Response, next: NextFunction) {
  console.log("status de l'erreur :", err.status);
  console.error(err.stack);
  if (err.status) {
    res.status(err.status).json({ erreur: `Requête invalide : ${err.status}` });
    return;
  }
  res.status(500).json({ erreur: "Erreur interne du serveur" });
}
