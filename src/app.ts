import express, { type Express, type Request, type Response } from 'express';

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

// ✏️ Trou : une route GET sur /montures qui renvoie MONTURES avec res.json
app.get('/montures', (req: Request, res: Response) => {
  res.json(MONTURES)
})

app.get('/', (req: Request, res: Response) => {
  res.send('salut!');
});

app.listen(3000);