import express, { type Express, type NextFunction, type Request, type Response } from "express";
import birds from './birds.ts';

const app: Express = express();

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

app.get("/", (req: Request, res: Response) => {
  res.send("root");
});

app.get("/montures", (req: Request, res: Response) => {
  const prixMax = req.query.prixMax;
  if (typeof prixMax !== "string") {
    res.json(MONTURES);
    return;
  }
  const prix = Number(prixMax);
  const filtre = MONTURES.filter((m) => m.prix <= prix);
  res.json(filtre);
});

app.put("/user", (req: Request, res: Response) => {
  res.send("Got a PUT request at /user");
});

app.delete("/user", (req: Request, res: Response) => {
  res.send("Got a DELETE request at /user");
});


app.get("/montures/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const monture = MONTURES.find((m) => m.id === id);
  if (!monture) {
    res.status(404).json({ testNomLibre: "C'est du JSON, on renvoit ce que l'on veut" });
    return;
  }
  res.json(monture);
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

  app.use('/birds', birds)

app.listen(3000);
