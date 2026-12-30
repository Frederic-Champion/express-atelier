import { type NextFunction, type Request, type Response } from "express";
// vérifier les format des données à modifier

export function verifierCorps(format: Record<string, string>) {
  return (req: Request, res: Response, next: NextFunction) => {
    const body = req.body || {};
    const entries = Object.entries(body);

    if (entries.length < 1) {
      res.status(400).send({ erreur: "données manquantes ou incomplètes" });
      return;
    }

    for (let i = 0; i < entries.length; i++) {
      const [cle, valeur] = entries[i];
      if (typeof valeur !== format[cle]) {
        res.status(400).send({ erreur: "format donnée inattendu" });
        return;
      }
    }
    next();
  };
}