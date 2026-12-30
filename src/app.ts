import express, { type Express } from "express";
import cors from "cors";
import tutoriel from "./brouillons/tutoriel.ts";
import { gererErreurs } from "./middlewares/gererErreurs.ts";
import accessoires from "./routes/accessoires.ts";
import montures from "./routes/montures.ts";
import verres from "./routes/verres.ts";
import rendezvous from "./routes/rendezvous.ts"

const app: Express = express();

app.use((req, res, next) => {
  console.log(req.method, req.originalUrl);
  next();
});

app.use(cors({ origin: "http://localhost:5173" }));

app.use(express.json());

app.use("/montures", montures);
app.use("/verres", verres);
app.use("/accessoires", accessoires);
app.use("/tutoriel", tutoriel);
app.use("/rendezvous", rendezvous)

app.use(gererErreurs);

const port = Number(process.env.PORT) || 3000;

app.listen(port, () => {
  console.log(`Serveur lancé sur http://localhost:${port}`);
});
