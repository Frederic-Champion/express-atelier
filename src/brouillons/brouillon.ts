/*

Livrable : une fonction chargerStock en async / await, qui charge /montures et /verres en parallèle avec Promise.all,
puis affiche le nombre d'éléments de chaque liste. En JS pur, sans gestion d'erreur.
Résultat attendu (selon tes données) : 3 montures, 2 verres
Test : ton serveur tourne, tu ouvres http://localhost:3000/montures, tu colles la fonction dans la console F12, puis tu l'appelles.

*/

async function chargerStock() {
  try {
    const [resV, resM] = await Promise.all.fetch(["/verres", "/montures"]);
    if (!([resV, resM]).ok) throw new Error("ceci est une eerreur")
    const [dataV, dataM] = await [resV, resM].json();
    return [dataV, dataM]
  } catch (e) {
    if (e instanceof Error) console.log("erreur", e.message);
  }
}
