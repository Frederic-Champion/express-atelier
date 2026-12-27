import express, { type Request, type Response } from "express";
import { verifierId } from "../middlewares/verifierId.ts";
import { verifierCorps } from "../middlewares/verifierCorps.ts";

interface Verre {
  id: number;
  nom: string;
  indice: number;
}

const VERRES: Verre[] = [
  { id: 1, nom: "Standard", indice: 1.5 },
  { id: 2, nom: "Aminci", indice: 1.6 },
];
const TYPE_DONNEE = { nom: "string", indice: "number" };

const router = express.Router();

router.get("/", (req: Request, res: Response) => {
  res.json(VERRES);
});

let idSuivante = VERRES.length + 1;
router.post("/", (req: Request, res: Response) => {
  const { nom, indice } = req.body ?? {};

  if (typeof nom !== "string" || typeof indice !== "number") {
    res.status(400).json({ erreur: "Le nom doit être un texte et l'indice un nombre" });
    return;
  }

  const verre = { id: idSuivante, nom, indice };
  idSuivante += 1;
  VERRES.push(verre);
  res.status(201).json(verre);
});

router.delete("/:id", verifierId, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const indexVerre = VERRES.findIndex((v) => v.id === id);
  if (indexVerre < 0) {
    res.status(404).json({ erreur: "référence introuvable" });
    return;
  }
  VERRES.splice(indexVerre, 1);
  res.status(204).end();
});

router.patch("/:id", verifierId, verifierCorps(TYPE_DONNEE), (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const body = req.body;
  const verre = VERRES.find((v) => v.id === id);
  if (!verre) {
    res.status(404).json({ erreur: "référence introuvable" });
    return;
  }
  Object.assign(verre, body);
  res.status(200).json( verre );
});

export default router;
