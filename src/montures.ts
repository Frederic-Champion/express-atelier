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
let prochainId = MONTURES.length + 1;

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
    res.status(404).json({ erreur: "Monture introuvable" });
    return;
  }

  res.json(monture);
});

router.delete("/:id", verifierId, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const indexMonture = MONTURES.findIndex((m) => m.id === id);
  if (indexMonture === -1) {
    res.status(404).json({ erreur: "Monture introuvable" });
    return;
  }
  MONTURES.splice(indexMonture, 1);
  res.status(204).end();
});

const TYPES_ATTENDUS: Record<string, string> = { nom: "string", prix: "number" };

router.patch("/:id", verifierId, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const monture = MONTURES.find((m) => m.id === id);
  if (!monture) {
    res.status(404).json({ erreur: "Monture introuvable" });
    return;
  }
  const data = req.body ?? {};
  if (Object.entries(data).length === 0) {
    res.status(400).json({ erreur: "Aucun champ à modifier" });
    return;
  }
  for (const [cle, valeur] of Object.entries(data)) {
    if (typeof valeur !== TYPES_ATTENDUS[cle]) {
      res.status(400).json({ erreur: `${cle} : champ inconnu ou format invalide` });
      return;
    }
  }
  Object.assign(monture, data);
  res.json(monture);
});

router.post("/", (req: Request, res: Response) => {
  const { nom, prix } = req.body ?? {};
  if (typeof nom !== "string" || typeof prix !== "number") {
    res.status(400).json({ erreur: "Le nom doit être un texte et le prix un nombre" });
    return;
  }
  const monture = { id: prochainId, nom, prix };
  prochainId++;
  MONTURES.push(monture);
  res.status(201).json(monture);
});

export default router;
