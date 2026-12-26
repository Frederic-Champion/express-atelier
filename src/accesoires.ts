import express, { type Request, type Response } from "express";

interface Accessoire {
  id: number;
  nom: string;
  prix: number;
  enStock: boolean;
}

const ACCESSOIRES: Accessoire[] = [
  { id: 1, nom: "loupe", prix: 50, enStock: true },
  { id: 2, nom: "cordon", prix: 5, enStock: false },
];

const router = express.Router();

router.get("/", (req: Request, res: Response) => {
  res.status(200).json(ACCESSOIRES);
});

router.post("/", (req: Request, res: Response) => {
  const { nom, prix, enStock } = req.body ?? {};
  if (typeof nom !== "string" || typeof prix !== "number" || typeof enStock !== "boolean") {
    res.status(400).json({ erreur: "problème de format attendu" });
    return;
  }
  const accessoire = { id: ACCESSOIRES.length + 1, nom, prix, enStock };
  ACCESSOIRES.push(accessoire);
  res.status(201).json({ message: "item bien enregistré", item: accessoire });
});

export default router;
