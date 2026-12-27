async function chargerMontures() {
  try {
    const res = await fetch("/montures");
    if (!res.ok) throw new Error(`Erreur ${res.status}`);
    const montures = await res.json();
    console.log(montures);
  } catch (e) {
    console.log(e.message);
  }
}

function Exercice() {
  fetch("/montures")
    .then((res) => {
      if (!res.ok) throw new Error(`Erreur ${res.status}`);
      return res.json();
    })
    .then((montures) => console.log(montures))
    .catch((e) => {
      console.log(e.message);
    });
}
