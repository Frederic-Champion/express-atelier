

const CLIENTS = [
  { id: 1, nom: "Martin", nouveau: false },
  { id: 2, nom: "Durand", nouveau: true },
];

app.get("/clients/:id", (req, res) => {
  const id = Number(req.params.id);
  const client = CLIENTS.find((c) => c.id === id);

  if (Number.isNaN(id)) next('route');

  if (!client) {
    res.status(404).json({ erreur: "Client introuvable" });
    return;
  }

  res.json(client);
});

app.get("/clients/nouveaux", (req, res) => {
  res.json(CLIENTS.filter((c) => c.nouveau));
});