import express, { type Request, type Response } from "express";
import { verifierId } from "../middlewares/verifierId.ts";
import { verifierCorps } from "../middlewares/verifierCorps.ts";
import verifierDuree from "../middlewares/verifierDuree.ts";

interface Rdv {
  id: number;
  client: string;
  motif: string;
  duree: number; //number en minutes
}

const RDV: Rdv[] = [
  {
    id: 1,
    client: "Obi Wan",
    motif: "Bilan visuel",
    duree: 30,
  },
  {
    id: 2,
    client: "Legolas",
    motif: "Ajustage",
    duree: 15,
  },
  {
    id: 3,
    client: "Harry Potter",
    motif: "Ajustage",
    duree: 15,
  },
];
let ID_SUIVANT = RDV.length + 1;

const router = express.Router();

router.get("/", (req: Request, res: Response) => {
  const { motif } = req.query;
  if (typeof motif !== "string" || motif.trim() === "") {
    res.status(200).json(RDV);
    return;
  }
  const liste = RDV.filter((r) => r.motif === motif);
  res.status(200).json(liste);
});

router.get("/:id", verifierId, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const rdv = RDV.find((r) => r.id === id);
  if (!rdv) {
    res.status(404).json({ erreur: "donnée inexistante" });
    return;
  }
  res.status(200).json(rdv);
});

const FORMAT_RDV = { client: "string", motif: "string", duree: "number" };
router.post("/", verifierCorps(FORMAT_RDV), verifierDuree, (req: Request, res: Response) => {
  const body = req.body;
  if (Object.keys(body).length !== Object.keys(FORMAT_RDV).length) {
    res.status(400).json({ erreur: "données incomplètes" });
    return;
  }
  const { client, motif, duree } = body;
  console.log("test:", req.body);
  const rdv = { id: ID_SUIVANT, client, motif, duree };
  ID_SUIVANT += 1;
  RDV.push(rdv);
  res.status(201).json(rdv);
});

router.patch("/:id", verifierId, verifierCorps(FORMAT_RDV), verifierDuree, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const body = req.body;
  const rdv = RDV.find((r) => r.id === id);
  if (!rdv) {
    res.status(404).json({ erreur: "donnée inexistante" });
    return;
  }
  Object.assign(rdv, body);
  res.status(200).json(rdv);
});

router.delete("/:id", verifierId, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const indexRdv = RDV.findIndex((r) => r.id === id);
  if (indexRdv < 0) {
    res.status(404).json({ erreur: "donnée inexistante" });
    return;
  }
  RDV.splice(indexRdv, 1);
  res.status(204).end();
});

export default router;
