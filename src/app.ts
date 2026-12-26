import express, { type Express, type NextFunction, type Request, type Response } from "express";
import birds from "./birds.ts";
import montures from "./montures.ts";
import verres from "./verres.ts";
import ceciEstUnTest from "./test-middleware.ts";
import accessoires from "./accesoires.ts";

const app: Express = express();

app.use(express.json());

app.use("/book", ceciEstUnTest);

app.get("/", (req: Request, res: Response) => {
  res.send("root");
});

app.get("/lapin", (req, res) => {
  res.json({ message: req.lapin });
});

app.put("/user", (req: Request, res: Response) => {
  res.send("Got a PUT request at /user");
});

app.delete("/user", (req: Request, res: Response) => {
  res.send("Got a DELETE request at /user");
});

const cb0 = function (req: Request, res: Response, next: NextFunction) {
  console.log("CB0");
  next();
};

const cb1 = function (req: Request, res: Response, next: NextFunction) {
  console.log("CB1");
  next();
};

const cb2 = function (req: Request, res: Response) {
  res.send("Hello from C!");
};

app.get("/example/c", [cb0, cb1, cb2]);

app
  .route("/book")
  .get((req: Request, res: Response) => {
    res.send("Get a random book");
  })
  .post((req: Request, res: Response) => {
    res.send("Add a book");
  })
  .put((req: Request, res: Response) => {
    res.send("Update the book");
  });

app.get("/plante", (req: Request, res: Response) => {
  throw new Error("Panne volontaire");
});

app.use("/birds", birds);
app.use("/montures", montures);
app.use("/verres", verres);
app.use("/accessoires", accessoires);

app.use((err: Error & { status?: number }, req: Request, res: Response, next: NextFunction) => {
  console.log("status de l'erreur :", err.status);
  console.error(err.stack);
  if (err.status) {
    res.status(err.status).json({ erreur: `Requête invalide : ${err.status}` });
    return;
  }
  res.status(500).json({ erreur: "Erreur interne du serveur" });
});

app.listen(3000);
