async function PromiseAll() {
  try {
    const [resM, resV] = await Promise.all([
      fetch("http://localhost:3000/montures"),
      fetch("http://localhost:3000/verres"),
    ]);
    if (!resM.ok || !resV.ok) throw new Error("problème de fetch");
    const [dataM, dataV] = await Promise.all([resM.json(), resV.json()]);
    console.log(await dataM);
    console.log(await dataV);
  } catch (e) {
    if (e instanceof Error) console.log(e.message);
  }
}
PromiseAll();