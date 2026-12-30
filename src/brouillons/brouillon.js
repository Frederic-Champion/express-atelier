
const stock = [
  { marque: "Ray-Ban", prix: 160 },
  { marque: "Oakley", prix: 210 },
  { marque: "Ray-Ban", prix: 120 },
  { marque: "Oakley", prix: 150 },
];

const newStock = stock.toSorted((a, b) => {
  const premier = a.marque.localeCompare(b.marque);
  premier.sort((a, b) => {
    const MARQUE = {"Ray-Ban": 1, "Oakley": 2};
    if (a.MARQUE )
  })
});

