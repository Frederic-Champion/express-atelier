const VENTES = [
  { reference: "RB-01", marque: "Ray-Ban" },
  { reference: "OA-07", marque: "Oakley" },
  { reference: "RB-22", marque: "Ray-Ban" },
  { reference: "PE-03", marque: "Persol" },
  { reference: "OA-11", marque: "Oakley" },
];

const ventes = new Set();

VENTES.map(v => ventes.add(v.marque))
console.log(ventes)