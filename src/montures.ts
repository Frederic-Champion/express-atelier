import express, { type Request, type Response } from "express";
import verifierId from "./verifierId.ts";

interface Monture {
  id: number;
  nom: string;
  prix: number;
}

const MONTURES: Monture[] = [
  { id: 1, nom: "Aviator", prix: 149 },
  { id: 2, nom: "Wayfarer", prix: 129 },
  { id: 3, nom: "Clubmaster", prix: 159 },
];

const router = express.Router();

router.get("/", (req: Request, res: Response) => {
  const prixMax = req.query.prixMax;
  if (typeof prixMax !== "string") {
    res.json(MONTURES);
    return;
  }
  const prix = Number(prixMax);
  const filtre = MONTURES.filter((m) => m.prix <= prix);
  res.json(filtre);
});

router.get("/:id", verifierId, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const monture = MONTURES.find((m) => m.id === id);
  if (!monture) {
    res.status(404).json({ testNomLibre: "C'est du JSON, on renvoit ce que l'on veut" });
    return;
  }

  res.json(monture);
});

export default router;
