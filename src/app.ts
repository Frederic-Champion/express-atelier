import express, { type Express } from "express";
import tutoriel from "./brouillons/tutoriel.ts";
import { gererErreurs } from "./middlewares/gererErreurs.ts";
import accessoires from "./routes/accessoires.ts";
import montures from "./routes/montures.ts";
import verres from "./routes/verres.ts";

const app: Express = express();

app.use(express.json());

app.use("/montures", montures);
app.use("/verres", verres);
app.use("/accessoires", accessoires);
app.use("/tutoriel", tutoriel);

app.use(gererErreurs);

const port = Number(process.env.PORT) || 3000;

app.listen(port, () => {
  console.log(`Serveur lancé sur http://localhost:${port}`);
});