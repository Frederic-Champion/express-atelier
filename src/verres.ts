import express, { type Request, type Response } from "express";

interface Verre {
  id: number;
  nom: string;
  indice: number;
}

const VERRES: Verre[] = [
  { id: 1, nom: "Standard", indice: 1.5 },
  { id: 2, nom: "Aminci", indice: 1.6 },
];

const router = express.Router();

router.get("/", (req: Request, res: Response) => {
  res.json(VERRES);
});

router.post("/", (req: Request, res: Response) => {
  const { nom, indice } = req.body ?? {};

  if (typeof nom !== "string" || typeof indice !== "number") {
    res.status(400).json({ erreur: "Le nom doit être un texte et l'indice un nombre" });
    return;
  }

  const verre = { id: VERRES.length + 1, nom, indice };
  VERRES.push(verre);
  res.status(201).json(verre);
});

export default router;
