import { type NextFunction, type Request, type Response } from "express";
// function qui sert à vérifier la durée entre 10 et 60 min pour l'exercice rendezvous.

export default function verifierDuree(req: Request, res: Response, next: NextFunction) {
  const body = req.body;
  if (body.duree < 10 || body.duree > 60) {
    res.status(400).json({ erreur: "le format duree n'est pas le bon" });
    return;
  }
  next();
}
