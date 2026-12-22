import { type NextFunction, type Request, type Response } from "express";

export default function verifierId(req: Request, res: Response, next: NextFunction) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).send({ message: "la data n'est pas un nombre" });
    return;
  }
  next();
}
