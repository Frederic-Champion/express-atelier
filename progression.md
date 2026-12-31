# 📓 Journal de progression — Phase 2

**État arrêté à la Session 163 · 1er décembre 2026 · ~473h de formation (estimé)**

> ⚖️ **Temporalité** : le §7 des instructions porte la carte de niveau par domaine, **datée S163**. Ce journal ne la redouble pas — il la **corrige au fil des séances**. En cas de divergence, **la source la plus récente fait foi** : une entrée de session postérieure prime sur le §7, sans qu'il soit nécessaire de réécrire les instructions.

> **Documents de référence** — `Archive-progression-Phase2-quat.md` (S137→S163) · `Archive-progression-Phase2-ter.md` (S94→S141) · `Archive-progression-Phase2-bis.md` (S60→S93) · `Archive-progression-Phase2.md` (S36→S59) · `Archive-progression-Phase1.md` (S1→S35) · `dettes-apprentissage.md` (registre, actualisé S163) · `audit-exercices-types.md` (actualisé S163 ; partie A vérifiée, partie B non sourcée) · `Projets_realises.md` (à jour S163) · `revision.md` (mesures fin Phase 1). `feuille-de-route-phase2-unique-S177.md` (ordre de la Phase 2 révisé, ajouter à la session 177) ·
> Les archives sont consultables directement : pour tout détail sur une séance ou une notion antérieure à la S162, aller les lire plutôt que reconstruire de mémoire.
> *Compte d'heures : ~414h au 04/11 (S141) + ~59h calculées sur les durées notées de S142 à S163.*
> 📌 **Exception de chapitre : 2 séances gardées** (au lieu de 5).

---

## 🧭 Où on en est — Phase 2

**Séquence Phase 2** : React ✅ → TypeScript des props ✅ → React Router (mode Declarative) ✅ → bloc React complet ✅ → Todo List (Odin) ✅ → `class` / `this` ✅ → Library (Odin), JS pur ✅ → lecture des composants classes ✅ → event loop, récursion, container queries ✅ → **Next.js 🔜** → base de données + authentification → Zod + React Hook Form → shadcn/ui → **SaaS optique** → tests, puis déploiement (+ CI simple, Sentry) → Figma → Phase 3.

**🎯 Cap décidé (S119 bis)** : **fin de Phase 2 au 31 janvier 2027**, puis Phase 3 allégée (une fonctionnalité IA greffée sur le SaaS). Pas de retard réel : le planning d'origine était ambitieux, aucun impératif de délai. Critère de candidature : « compétent et confiant », à traduire en conditions concrètes en fin de Phase 2. *Avec Next.js qui s'ouvre début décembre, la date est à reconsidérer en fin de bloc base de données + authentification.*

### 🏁 Bilan de fin du front-end (S1 → S163)

- **Socle** : HTML, CSS, Tailwind v4, JavaScript (DOM, async, classes, modèle d'exécution), Git + branches + PR.
- **React complet** : hooks de base, React Router, Context, hooks personnalisés, `useReducer`, mémoïsation, portails, ErrorBoundary, TypeScript des props et typage courant.
- **Projets canoniques** : Calculator · CV Application · Memory Card · Shopping Cart · Todo List (React + TS) · Library (JS pur + TS, CSS classique). Lighthouse accessibilité 100 sur les trois derniers.
- **Lire le code d'un autre** : composants classes React lus, traduits dans les deux sens, testés sur le dépôt d'Apheiro (bug réparé, revue de code rendue).
- **Registre des dettes** : 24 lignes, **plus aucune 🔴**. Les 🟠 restantes arriveront d'elles-mêmes (images et SEO avec Next.js, regex et impression avec le SaaS, debugger au prochain vrai bug, `for...in` en révision).
- **Ce qu'on emporte de chaud dans Next.js** : la raison de `memo`, un Provider qui ne lit pas son Context, `?.` masquant vs `!`, le bon étage d'un `flex`, `this.setState(maj, callback)`. Context, `useReducer` et mémoïsation y seront rares : **la rotation les entretient**.
- **Ressenti de Frédéric (S160)** : lecture de l'ancien React acquise mais « fébrile » ; impression que les hooks avancés « commencent à fuir ».

**Domaines verrouillés 🔒 (mode entretien, ne pas réenseigner)** : `useEffect` (S55) · socle fetch async/await (S90) · TS des props (S64) · React Router Declarative (cycles fermés S105-S110) · `useRef` (cycle fermé S108) · Context API + hook personnalisé (cycle fermé S131) · circuit `useReducer` + Context (S128-S130) · `<dialog>` (cycle fermé S143) · propagation des événements (cycle fermé S144) · `class` / `extends` / `super` (cycle fermé S146) · `bind` (cycle fermé S147).
⚠️ Le verrou porte sur le **mécanisme**, pas sur les APIs navigateur qu'on y branche — celles-là s'oublient. **Verrouillé ne veut pas dire infaillible** : un Provider qui lit son propre Context (S162) est une rechute sur un domaine verrouillé.

---

## 🔥 Dettes chaudes

_Ce ne sont plus des notions incomprises, mais des **règles sues qui ne se déclenchent pas au clavier**. Le remède est la pratique en contexte, pas le réenseignement._

**Réflexes non déclenchés à l'écriture**

- **`memo` : l'exception à « un composant se rend en entier »** 🔴 — juste à froid en S155, **rechute S163** (« les deux boutons se rendent, ils font partie de `Compteur` »). Confirmé seulement par l'observation. Geste : lire la balise de l'enfant `memo`, prop par prop, « même référence qu'au rendu précédent ? ».
- **Un Provider fabrique la valeur, il ne lit pas son propre Context** 🔴 — le Provider appelait le hook d'accès (S162). Réponse donnée : tableau canal / émetteur / poste.
- **`?.` qui masque un `null` vs `!` sur une garantie structurelle** 🟡 — rechutes S154, S156. `?.` légitime seulement quand l'absence est réelle et que « ne rien faire » est le bon comportement.
- **`flex-row` / `flex-col` sur l'élément qui dispose ses enfants** 🟡 — classe posée un étage trop haut (S163), corrigé seul.
- **Prop fonction : `fn` vs `fn()`, `() => fn` qui renvoie sans appeler** 🟡 — rechutes S145, S158.
- **`submit` écouté sur le `<form>`, pas sur le bouton** 🟡 — rechute S154 (un indice a suffi).
- **Déstructuration `[cle, valeur]` dans un `for...of`** 🟡 — sue, non déclenchée (S160).
- **Pas de classe Tailwind construite par morceaux** 🟡 — rechute S152 (table de classes complètes).

**Familles récurrentes à surveiller**

- **Assemblage de notions connues** — `try` / `catch` + validation + reconstruction dans un même bloc, sans modèle : bloqué (S156). Écrit seul le lendemain quand c'était découpé (S157). Une étape à la fois, sur son propre code.
- **Consigne lue trop vite** — `Map` (S153), `console.log("fin")` omis (S160), prédiction sautée. Pas un trou, une mesure perdue.
- **Console non vidée avant de lire un résultat** — faux constat en S163. Rappel à chaque test par la console.
- **Effort long sur une recherche** — au-delà de 15 min (MDN, doc), demander un indice (règle S149).

**Neuf, un seul passage — ne pas surévaluer**

- Event loop (tâches / microtâches) 🟢 · récursion 🟢 mécanisme / 🟡 arborescence · container queries 🟢 · `do...while` 🟢 compris / 🟡 syntaxe.
- `this.setState(maj, callback)` 🟡 · `defaultChecked` (non contrôlé) 🟡 · `setState(null)` 🟡 · cycle de vie fonction → classe 🟡.
- `:has()`, `[data-…]`, `attr()` (lecture) · `pointer-events` · `lastElementChild` · `<svg>` inline → `display: block` · `scroll-snap` (lecture).

---

## 🔁 Cycles de reprise ouverts

_Règle §6 : ouverte en N → rejouée en N+2 → puis en N+5. Une notion ouverte passe **avant** l'ouverture d'une nouvelle._

| Notion | Ouverte | Prochaine reprise | État |
|---|---|---|---|
| Event loop (ordre `setTimeout` / `.then` / `await`) | S162 | **N+2 ≈ S164**, puis N+5 ≈ S167 | 🟢 un passage |
| Container queries (`@container`, `@md:`) | S163 | **N+2 ≈ S165** · test 2 (`md:` sans `@`) non confirmé | 🟢 un passage |
| `memo` : raison du rendu bloqué | rechute S163 | **recroiser en priorité** (autre code, à froid) | 🔴 à froid |
| Provider / hook d'accès (qui fabrique, qui lit) | rechute S162 | **recroiser en priorité** | 🔴 |
| `this.setState(maj, callback)` | S159 | recroiser (lecture de code classe) | 🟡 |
| `data-*` + délégation | S155 | N+2 non joué → recroiser | 🟢 |
| Récursion | S162 | **plus tard** (demande de Frédéric) | 🟢 mécanisme |
| `date-fns` (`parseISO` avant toute échéance) | S149 | en contexte (SaaS) | 🟡 |
| Composants classes (lecture) | S158-S160 | entretien : une lecture ponctuelle en révision | 🟢 « fébrile » |

---

## 📋 File d'attente des notions repoussées

_Liste **complète**, triée par importance. Croisée avec `dettes-apprentissage.md` (S163)._

### 🔴 Groupe 1 — prérequis réels de la suite (à programmer)

- **Next.js** : version et procédure d'installation **à vérifier dans la doc officielle** (qualifier la source). Tutoriel officiel nextjs.org à vérifier comme projet d'ancrage (`audit-exercices-types.md`). Nouveau dépôt ou dossier : à décider ensemble.
- **Images responsives + SEO technique** — à greffer sur les premières séances Next.js (`<Image>`, Metadata). Dettes 🟠 du registre.
- **Debugger navigateur** — au prochain vrai bug de logique, avant la console. Dette 🟠 (type B depuis S163).
- **Exercices de typage TS réguliers** — demande explicite S86. Axe de travail continu, pas une dette.
- **Utility types au-delà des quatre** — décision S81/S86 : **en lecture uniquement**, avant la phase de candidature.

### 🟡 Groupe 2 — après Next.js / au moment du SaaS (ne pas encombrer l'ouverture de séance)

- Base de données (PostgreSQL / Prisma / Supabase) + authentification.
- Zod + React Hook Form · **regex** (validation par champ, dette 🟠) · shadcn/ui (prérequis acquis : Tailwind, `cn()`, tokens par rôle).
- **Calendrier** — demande explicite (S150-S152) : Calendar de shadcn/ui sur le SaaS (rendez-vous), à vérifier.
- **CSS d'impression** (devis, ordonnance) — dette 🟠.
- **Tests** (Vitest, React Testing Library, Playwright) — **avant le déploiement du SaaS**.
- **CI simple** (GitHub Actions : lint + typecheck + tests) + **Sentry** — au déploiement (décision S139).
- **React Compiler** — décision d'activation au moment du SaaS (v1.0 stable, supporté par Next.js 16, source vérifiée S129).
- **Figma** — en Phase 2, avant le passage en Phase 3.
- **`scroll-snap`** (glissement au doigt) — demande explicite S152, cours léger donné, à pratiquer plus tard.
- `IntersectionObserver` version React · `useErrorBoundary` · `peer` (Tailwind) · `@utility` (v4, non vérifié) · `for...in` (micro-tâche en révision).
- Lectures avant candidature : chaîne de prototypes, `call` / `apply`, `static`, generics avancés, BEM, render props.

### 🗑️ Item mort — à retirer

- Retirés lors de cette refonte car faits : Todo List, Library, traduction composant classe → hooks, event loop, récursion, `while` / `do...while`, container queries, dates (`date-fns`), `reduce` accumulateur objet.

---

## 🔄 Rotation de révision éclair active

Une révision éclair = **2 à 3 items, tous avec du code** (écrire 3 à 15 lignes · déboguer · prédire), ~15 min. Jamais sur le sujet du jour, **jamais la même question d'une séance à l'autre** (même notion, autre code). **Dire quand les items sont indépendants** (S157). Une réponse juste formulée avec ses mots est une réponse juste.
**Décision post-S140** : la rotation sert à **entretenir la mémoire dans le temps**, pas seulement à réparer des échecs. Les notions neuves y entrent quelques jours après leur ouverture.
**📏 Consigne de tirage (S159)** : piocher **aussi dans les notions anciennes**, non retravaillées depuis longtemps, pas seulement dans les rechutes de la veille. **Pendant Next.js** : au moins un item sur les hooks avancés à chaque révision, tant qu'ils ne reviennent pas en contexte.

**🔴 Priorité haute**
- `memo` / `useMemo` / `useCallback` : l'exception à « un composant se rend en entier » · objet littéral = nouvelle référence · objet fixe → constante hors composant (rechute S163)
- Context : un Provider fabrique, il ne lit pas · hook d'accès + garde + `throw` (rechute S162)
- `useReducer` : circuit complet, **à écrire** (reducer, union d'actions, `dispatch`, état initial)
- Event loop : prédire un ordre mêlant `setTimeout`, `.then` et `await` (cycle N+2)
- Container queries : `@md:` (conteneur) vs `md:` (écran) · `flex-*` sur l'élément qui dispose ses enfants (cycle N+2)
- `?.` masquant vs `!` sur garantie structurelle
- `this.setState(maj, callback)` vs `setX` + `useEffect`

**🟡 Priorité moyenne**
- ErrorBoundary : `onError` (plantage) / `onReset` (avant chaque essai) / `resetKeys` (essai automatique) · ne protège pas le code du parent
- `as Node` (type) vs `contains` (position) · `location.state` = objet transporté, typé `any`
- `useRef` valeur : critère « est-ce que je l'écris dans mon JSX ? » · `key` pour remonter un champ à `defaultValue`
- Formulaire : `submit` sur le `<form>` · type par défaut d'un `<button>` · conversions à la sortie de `FormData` (`String` / `Number` / `has`) · `defaultChecked` vs `checked`
- Composants classes : tiroirs `<Props, State>` · `setState` fusionne / `useState` remplace · `componentDidUpdate` + comparaison ↔ dépendances · un effet = une responsabilité · `setState(null)`
- Lecture de code : le sens d'une clé se lit là où on l'écrit · suivre une valeur dans des objets imbriqués · lire une pile d'erreur de bas en haut · terminal vs console du navigateur
- DOM vanilla : `data-*` / `dataset` · délégation (`e.target` + `instanceof`) · `change` vs `click` sur une case · `append` imbriqué / `textContent` efface les enfants · `lastElementChild` vs `lastChild` · `pointer-events: none` · fichier non importé = jamais exécuté
- Classes JS : `JSON.parse` perd les méthodes → reconstruire · paramètre optionnel + `??` · `find` (objet) vs `findIndex` (position) · une méthode agit sur l'objet qui la porte · `this.methode()` vs `super.methode()`
- Modules : import circulaire → paramètres · `import type` si le nom ne sert que de type, import normal pour `new`
- `try` / `catch` qui affecte une valeur dans chaque branche (à confirmer une fois)
- Déstructuration `[cle, valeur]` dans un `for...of` · `do...while` (au moins un tour, rien après le `while`)
- `.then` : place du `.catch` en bout de chaîne
- Dates : `parseISO` avant toute échéance · stocker brut / formater à l'affichage · mois à 0, `getDate` / `getDay`
- Tri à plusieurs critères (comparateur, stabilité) · table de traduction `Record` + crochets avec clé variable · `Record` : pourquoi l'annoter
- `@keyframes` + `--animate-*` + `motion-safe:` / `prefers-reduced-motion` (ressenti « fébrile ») · `opacity` de 0 à 1 · `ease-out` pour une entrée
- CSS classique : reset `margin: 0` vs `auto` · `:has()` / sélecteur d'attribut / `:nth-child` · noms de propriétés (`flex-shrink`, pas `shrink`)
- Tailwind : `@theme` (crée) vs `.dark` / `@layer theme` (change la valeur) · `inert` (attribut JS) vs `invisible` (classe, annulable par `md:`) · `overflow` sur un axe → l'autre passe en `auto` · `blur` vs `backdrop-blur` · `color-scheme` · `<label>` enveloppant vs `htmlFor` · pas de classe construite par morceaux
- Mise en page : `self-stretch` vs `w-full` avec marges · `min-h-screen` (plancher) vs `h-screen` + `min-h-0` + `overflow-y-auto` · bouton dans un bouton interdit

**🟢 Priorité basse (entretien)**
- **Notions anciennes à réveiller (consigne S159)** : closures et scope · `var` / `let` + boucle · coercion · `fetch` POST · `IntersectionObserver` · `sort()` non mutant · `Object.entries` · `switch` · `localStorage` + `JSON` · `<details>` / `<summary>` · Grid (`col-span`, `auto-rows`) · `position: fixed` + bloc conteneur · `@layer base` · inline vs block
- `Map` / `Set` (justes à froid S156 ; usage réel de `Map` encore abstrait) · `FormData` + `Object.fromEntries` (juste à froid S156, à confirmer une fois)
- `reduce` sous plusieurs formes (regroupement confirmé S153, S158) · `Object.assign` / `structuredClone`
- `bind` / champ en flèche dans une classe · `class` / `extends` (cycles fermés)
- `??` vs `||` · `setTimeout` / file d'attente · tri des dépendances (justes à froid S142, S147, S154)
- `createPortal` · `state` d'historique vs URL · `<dialog>` (`show()` vs `showModal()`, `::backdrop`, `m-auto`)
- `classList` = `DOMTokenList` · `className` / `classList.add` / `setAttribute("class")`
- Récursion : cas de base, ordre avant / après l'appel (**plus tard**, demande de Frédéric)
- Lecture ponctuelle d'un court composant classe (entretien de la lecture de l'ancien React)
- Positionnement, flex / grid, texte et image, accessibilité (`focus-visible`, `inert`), outils (`npm ci` vs `npm install`, peer dependency, `restore` / `revert`, dev vs build) : liste détaillée de la S141 dans l'archive

### Sortis de rotation (à surveiller, ne plus tirer)

`return` oublié / branche silencieuse · `return` seul sur sa ligne · `undefined` + nombre → `NaN` · argument manquant → `undefined` · `react` vs `react-dom` · `<Routes>` n'accepte que des `<Route>` · `.tsx` de composants n'exporte que des composants · `ring` vs `border` · vider l'état opposé dans `try` / `catch` · De Morgan · `toFixed` renvoie une chaîne · `e.key` vs `e.code` · élément toujours rendu pour l'animer · `focus-within` · chaînes truthy · coercion `+` et priorité des opérateurs · critère de nettoyage d'un effet · `setInterval` / `clearInterval` · `NavLink` / `end` · inline vs block · `position: fixed` · `slice` / `splice` · `rem` / `px` · échelle Tailwind · `fn` vs `fn()` (hors position inhabituelle) · flèche qui renvoie un objet `=> ({ })` · crochets avec variable / clé absente → `undefined` · `+` entre deux tableaux → chaîne · spread de tableau sur `undefined` · `!` assertion vs négation · `Array.isArray` / `every` · propagation · `group-open:`.

### 🚫 Interdit de tirage

Aucun. *(`reduce` accumulateur objet, interdit depuis S68, a été levé en S149 après un vrai chiffre à l'écran.)*

---

## ⚠️ Points de vigilance actifs

- **Écrire des consignes claires — toujours la récurrence n°1.** Format engagé (S137) : **livrable · résultat attendu à l'écran · tests**, rien d'autre. **Nommer l'outil ou la notion attendue** (S143, S148). Dire quand les items d'une révision sont indépendants (S157). Phrase à trous quand une consigne de rédaction est floue (S159).
- **Simple, synthétique, concis (S155).** Corrections de deux paragraphes maximum. Guider par questions, **ne donner le code que sur demande explicite**. « Version pro » ou « pourquoi c'est mieux » : 3-4 lignes d'abord (version pro · ce qu'elle apporte · pourquoi c'est utile · ce que ça change aujourd'hui), le détail s'il le demande (S145).
- **Partir de son code.** Quand il a déjà écrit une forme proche, montrer ses fichiers et ne changer qu'une chose (S151, S155). Un exemple entièrement déroulé avant un exercice de même taille (S159). En lecture de code, poser les deux endroits côte à côte (S160).
- **Observation dès que l'abstrait ne passe pas** — `key` (S148), `memo` (S163), récursion (S162). Ne pas réexpliquer trois fois par écrit.
- **Ne jamais donner un exercice sur un mécanisme non enseigné** — `parentNode` (S159), tiroirs `<Props, State>` (S158), `confirm()` (S161), factorielle (S162). Vérifier chaque notion d'un exercice **avant** de l'écrire.
- **Dosage.** Une notion par message, le problème avant le code (S154). Ne pas imposer une abstraction sans usage réel (S155). Un assemblage de notions connues se fait une étape à la fois (S156).
- **Mise en page** : chercher la solution CSS native avant le JS (S151) ; demander le comportement attendu au défilement et la chaîne des parents avant de proposer (S150).
- **Décisions de conception** : répondre par la norme pro quand il la demande (S144) ; poser les options en une fois et le laisser trancher (S147).
- **Pas de diagnostic sans la source.** Vider la console avant de lire un test. N'illustrer qu'avec une valeur vue à l'écran ou dans le code (S159).
- **Commencer par ce qui est réussi.** Un encouragement court sur un point réussi est attendu.
- **Il se sous-note** — recalibrer vers le haut quand la mesure dépasse l'auto-évaluation. **Symétrie** : un exercice réussi au prix d'un effort long est **fragile**.
- **Fatigue de fond.** Vérifier l'énergie **avant** de charger, caler le lourd (Next.js) sur les créneaux frais.

**Règles de travail** : remonter dans les instructions du projet lors de la refonte S163 (§1, §6, §9).

**🎹 Raccourci en cours** : `Ctrl+Alt+↓` / `↑` (Add Cursor Below / Above), couplé à `Fin` / `Début` et `Ctrl+←` / `→` — adopté en S155, pas réutilisé depuis faute d'occasion. Actés depuis S141 : `Alt+Maj+M` (Emmet : Remove Tag, S146). Abandonné : `Alt+Maj+→` / `←` (Expand / Shrink Selection, S155).

---

## ➡️ Prochaine étape

1. **Ouverture** : énergie, puis révision éclair (event loop N+2 · `memo` à froid sur un autre code · une notion ancienne).
2. **Next.js** : version actuelle et procédure d'installation **lues dans la doc officielle** (source annoncée), puis installation. Dépôt : nouveau ou dans un existant, à décider ensemble.
3. **Container queries** N+2 ≈ S165 (+ test 2 non confirmé).
4. Les instructions du projet sont mises à jour (S163) : la carte §7 repart de là.

Vérifier l'énergie en ouverture.

---

---

# Sessions

## Session 162 — Révision Context / closure + event loop + point sur les dettes + récursion + `while` / `do...while`

**Durée** : ~2h15 (dimanche, 9h40-12h15). Énergie bonne. Pas d'arrêt net ; deux blocages levés en changeant d'angle (récursion, `do...while`).

**🎹 Raccourci** : `Ctrl+Alt+↓` / `↑` — pas encore eu l'occasion, reconduit (« ça viendra »).

**Vérifié en ouverture** : `dist` est bien dans le `.gitignore` d'`odin-library` ✅.

---

### Révision éclair (2 items, indépendants)

- **Écrire — hook d'accès à un Context** 🟢 : `useContext` + garde + `throw` + `return`, juste. **Allé au-delà de la consigne** en écrivant le Provider → 🔴 **le Provider appelait `useMagasin()`** (lit le Context qu'il fournit → `null` → son propre `throw`). « Je me mélange les pinceaux » → **réponse demandée et donnée** : tableau canal / émetteur (fabrique + diffuse) / poste (lit), valeur du Provider tirée d'un `useState`, de props ou d'une constante.
- **Prédire — closure (`creerCompteur`)** 🟢 : `1 2 1 3`. Raison à préciser : ce n'est pas le nom qui sépare `a` et `b`, chaque appel crée sa propre variable `total`.

### Event loop — ouvert 🟢

- Partie 1 : une seule main · pile d'appels · le navigateur attend à côté · file des tâches · la boucle ne prend la suite que quand la pile est vide. **Prédiction `1 4 3 2` juste** ; précision : un callback entre dans la file quand son minuteur finit, pas dans l'ordre d'écriture.
- Partie 2 : file des microtâches (`.then`, suite après `await`) vidée entièrement avant chaque tâche · le code avant le premier `await` est synchrone · `Promise.resolve()` (expliqué à sa demande). Prédiction `1 2 3 4 5` juste (⚠️ mes numéros suivaient l'ordre de la réponse), puis **`fin prêt M2 T1 T2` juste sans indice**.
- Retenu par lui : direct → microtâches → tâches. Précisions données : les microtâches repassent entre deux tâches · `setTimeout` ordonnés par fin de minuteur. Lien React : tout ce qui suit un `await` dans un handler arrive plus tard.

### Point sur `dettes-apprentissage.md` (type A uniquement)

Fait à sa demande. Après cette séance : **plus aucune dette 🔴**. 🟠 restants : regex (SaaS) · images responsives et SEO (Next.js) · container queries (**mardi**) · CSS d'impression. Le reste est du 🔵, surtout en lecture.

### Récursion — ouverte 🟢

- Cours : cas de base + appel récursif sur un problème plus petit · pile d'appels · `RangeError: Maximum call stack size exceeded` sans cas de base · valeur renvoyée qui remonte (`somme`).
- 🔴 **Exercice factorielle : « très abstrait, je ne comprends pas ce que je fais »** → la factorielle (notion de maths non enseignée) s'empilait sur la récursion. **Ce qui a débloqué** : l'**observation** (« J'entre » / « Je ressors » dans la console, prédiction fausse), puis l'appel `a()` → `b()` qu'il connaît + déroulé décalé copie par copie (« chaque copie garde son `n` et attend celle du dessous »). « Cette fois j'ai compris. »
- **Exercice en deux étapes écrit seul** 🟢 : ordre décroissant, puis croissant en déplaçant **une seule ligne**, raison juste.
- Partie 2 en lecture : arborescence imbriquée (`afficher(rayon)`, cas de base implicite par le `forEach` d'un tableau vide, `repeat`) · top 3 des usages (arborescence + **composant React récursif**, objet / JSON imbriqué, arbre système / DOM). Liste imbriquée : la sous-liste va **dans** le `<li>`, compris.
- **Demande de Frédéric : la récursion entre en rotation, à reprendre plus tard.**

### `while` / `do...while` — soldé (« rien de compliqué »)

- `for` (nombre de tours connu) vs `while` (tant que) · boucle infinie · `while (true)` + `break` (son souvenir de Python) · `do...while` = au moins un tour.
- **Écrire `while`** 🟡 : résultat juste pour 230 €, mais `reste >= 0` (entre quand il reste 0 €) + `if` / `break` qui doublait la condition. Test « reste 0 » non joué (sa décision) ; correction donnée en une ligne.
- **Prédire `do...while`** 🟢 (après réflexion) : `do` affiché une fois, `while` jamais.
- **Écrire `do...while`** : consigne incomprise → reformulée (but en une phrase + deux gestes) · 🔴 **bloc `{ … }` placé après le `while`** (lu par JS comme un bloc isolé, exécuté une fois) → correction demandée et donnée.
- 🟡 → 🟢 **« je croyais que `do` s'exécute une seule fois »** → « **au moins** une fois », tableau tour par tour. Puis « alors quelle différence avec `while` ? » → **même exemple écrit avec `while`** (premier tirage obligatoire avant la boucle, ligne répétée). Reformulation juste de sa part.

---

**Niveaux** : hook d'accès à un Context 🟢 · Provider fabrique / ne lit pas 🔴 → donné · closure 🟢 · event loop (ordre direct → microtâches → tâches) 🟢 un passage · `Promise.resolve()` 🟢 compris · récursion : mécanisme 🟢 (compris par l'observation) / écriture simple 🟢 / arborescence 🟡 (lecture) · composant récursif 🟡 (lecture) · `while` 🟢 · `do...while` 🟢 compris / syntaxe 🟡 (rien après le `while`).

**🆕 Notions ouvertes ce jour** : event loop (tâches / microtâches) · `Promise.resolve()` · récursion · composant React récursif (lecture) · `while` / `do...while` · `repeat`.

**✅ Dettes soldées** : **event loop** et **récursion** (les deux derniers 🔴 du registre, ouverts) · **`while` / `do...while`**.

**⚠️ Mes erreurs**
1. **Factorielle donnée comme exercice de récursion** : notion de maths jamais enseignée, empilée sur la nouveauté (§9).

**🔄 Cycle de reprise** : event loop → N+2 ≈ S164 · récursion → plus tard (demande de Frédéric) · Provider / hook d'accès → recroiser.

**🔄 Rotation** : **entrent** — event loop : prédire un ordre mêlant `setTimeout`, `.then` et `await` (priorité haute) · récursion (cas de base, ordre avant / après l'appel ; plus tard) · un Provider fabrique la valeur, il ne lit pas son propre Context · `do...while` : au moins un tour, rien après le `while`. **Restent en priorité haute** — `memo` / `useMemo` / `useCallback` · Context + hook d'accès · `useReducer` (à écrire). **Consigne maintenue** : tirer aussi dans les notions anciennes.

**🗂️ Documents à mettre à jour (mardi)** : `dettes-apprentissage.md` (plus aucun 🔴 ; soldés depuis S141 : event loop, récursion, `while` / `do...while`, `reduce` accumulateur objet, dates via `date-fns`, classes, lecture des composants classes) · `Projets_realises_Frederic` (Todo List, Library, atelier Apheiro) · instructions du projet (§7 daté S141, règles S145 / S155 à remonter au §1, §4, §5, §11) · archivage de `progression.md` (S142 → S162).

**⏭️ Prochaine étape — mardi**
1. **Container queries** (dernier 🟠 CSS sans terrain prévu).
2. **Archivage de `progression.md` + mise à jour des instructions, du registre des dettes et des projets réalisés** : méthode à voir ensemble en ouverture.
3. Puis **Next.js** : version et procédure d'installation à vérifier dans la doc officielle.

## Session 163 — Révisions reducer / `memo` + container queries

**Durée** : ~45 min (mardi, en plusieurs fois, chrono en pause entre les reprises). Énergie bonne. Pas d'arrêt net.

**🎹 Raccourci** : `Ctrl+Alt+↓` / `↑` — pas encore eu l'occasion, reconduit.

---

### Révision éclair (2 items, indépendants)

- **Écrire — reducer (`switch` + objet complet renvoyé)** 🟢 : juste du premier coup, `useReducer` branché avec l'état initial. Pas de `default` nécessaire (union couverte).
- **Prédire — `memo` + `useCallback`** 🔴 → 🟢 par l'observation : prédit « les deux boutons se rendent, ils font partie de `Compteur` » (la règle « un composant se rend en entier » sue, **l'exception `memo` non déclenchée**). Tableau donné (référence gardée par `useCallback` → bloqué / flèche recréée → rendu). Console non vidée → faux constat (« les deux se rendent ») → prop `nom` sur chaque bouton + console vidée → **confirmé à l'écran** : seul le 2ᵉ se rend.

### Container queries — ouvert 🟢

- Cours (source vérifiée : doc Tailwind + dépôt du plugin, natif depuis v4.0) : media query = écran / container query = conteneur parent · CSS natif (`container-type: inline-size` + `@container (min-width: …)`) puis Tailwind (`@container` sur le parent, `@md:` sur l'enfant, mobile first, `@max-md:`) · `md:` pour la mise en page de la page, `@md:` pour un composant réutilisé.
- **Exercice** : `CarteMonture` placée deux fois (large / étroite), largeur passée par la page (`className`, bonne idée). **Variante valable** : `@container` sur l'`<article>` lui-même, mise en page sur la `<div>` enfant. Erreur : `flex flex-col` **un étage trop haut** (sur l'`<article>`, pas sur l'élément qui dispose les enfants) → corrigé seul, fonctionne. Retouches signalées : `className: any` → `className?: string` · template literal → `cn()`. **Test 2 (`md:` sans `@`) : non confirmé.**

---

**Niveaux** : reducer 🟢 · `memo` (raison) 🔴 à froid → 🟢 observé · console vidée avant de lire 🟡 (rappel) · container queries 🟢 (un passage) · `flex-row` exige un parent `flex` (le bon étage) 🟡.

**🆕 Notions ouvertes ce jour** : container queries (`@container`, `@md:`, `@max-md:`, `container-type`).

**✅ Dettes soldées** : **container queries** (dernier 🟠 CSS sans terrain prévu).

**🔄 Cycle de reprise** : container queries → N+2 · `memo` → recroiser en priorité · event loop → N+2 ≈ S164.

**🔄 Rotation** : **entrent** — `@md:` (conteneur) vs `md:` (écran) · `flex-row` / `flex-col` sur l'élément qui dispose ses enfants. **Restent en priorité haute** — `memo` : l'exception à « un composant se rend en entier » (rechute) · event loop · Context (un Provider fabrique, ne lit pas).

**🗂️ Mises à jour faites (fin de S163, autre conversation)** : archive S137 → S163 créée · `dettes-apprentissage.md` · `Projets_realises.md` · `audit-exercices-types.md` · nouveau `progression.md` · instructions du projet (à suivre).

**⏭️ Prochaine étape**
1. **Next.js** : version et procédure d'installation à vérifier dans la doc officielle.
2. Révision éclair : event loop N+2 · `memo` à froid.

🆕 **Le chapitre front-end est terminé.** Tu peux créer une nouvelle conversation pour la suite : **Next.js**.

### Mise à jour du projet (fin de S163, ~1h15, autre conversation)

**Durée totale S163** : ~2h (45 min de révisions + container queries · 1h15 de mise à jour du projet).

- **Archive** : `Archive-progression-Phase2-quat.md` (S137 → S163) créée.
- **`dettes-apprentissage.md`** : 31 → 24 dettes, **plus aucune 🔴** (event loop, récursion, boucles, `reduce` accumulateur objet, dates, container queries soldés ; debugger en type B).
- **`Projets_realises.md`** (renommé) : Todo List, Library, composants classes, atelier Apheiro, socle JS S142 → S163.
- **`audit-exercices-types.md`** : Todo List et Library ✅ ; prochain ancrage = Next.js puis SaaS.
- **`progression.md`** : en-tête refondu pour le chapitre Next.js (bilan de fin du front-end, rotation et entretien détaillés), exception de chapitre : 2 séances gardées.
- **Instructions du projet** : carte §7 datée S163, règles de travail S142 → S163 remontées (§1, §6, §9), dépôts, outils et documents à jour. §10 inchangé.

**⏭️ Prochaine étape** : **Next.js**, nouvelle conversation.

<!-- Les nouvelles entrées de session commencent ici -->

## Session 164 — Ouverture du chapitre Next.js : choix du cours, pnpm, installation, chapitres 01 à 03

**Durée** : ~4h (mercredi, 10h50-19h05 avec pauses). Énergie bonne. Pas d'arrêt net.
*(Mardi soir après la S163, ~15 min : exercice Provider `FavorisProvider` → 🔴 2ᵉ rechute, le Provider appelait `useFavoris()` ; correction demandée et donnée.)*

**🎹 Raccourci** : `Ctrl+Alt+↓` / `↑` — pas encore eu l'occasion, reconduit.

---

### Révision éclair (3 items, indépendants)

- **Écrire — Provider `ModeProvider`** 🟢 : `useState<Mode>` + `basculer` en forme `prev =>`, ne lit pas son propre Context. Juste à froid le lendemain de la rechute.
- **Prédire — event loop (N+2)** 🟢 : `A C F D E B` juste. Rappel demandé sur `Promise` / `Promise.resolve()` (donné : états, `.then` → microtâche, promesse déjà tenue reste asynchrone).
- **Prédire — `memo` à froid** 🟢 : seul `Fiche` se rend, juste. Raison demandée : primitive comparée par valeur / objet littéral = nouvelle référence → tableau donné.

### Décisions d'organisation (Next.js)

- **Cours officiel « Learn Next.js »** (nextjs.org/learn, source vérifiée : dashboard Acme, chapitres 00 → 16) = projet d'ancrage. React Foundations sauté. Méthode : il lit le chapitre → reprise ensemble (pourquoi, questions) → il code → exercice optique pour rejouer.
- **Dépôts** : `nextjs-dashboard` (le cours) · `nextjs-atelier` (exercices, une route par notion, **à créer au premier exercice**) · dépôt du SaaS plus tard.
- **pnpm adopté pour le cours** (expliqué : entrepôt central + raccourcis, rigueur des dépendances, un seul gestionnaire par projet). Projets Vite restent sur npm. Équivalent de `npm ci` = `pnpm install --frozen-lockfile` (**de mémoire, à vérifier**).
- **Vercel** : compte à créer au chapitre 6 seulement, plan Hobby gratuit. Question de la visibilité publique du déploiement à reposer au chapitre 6.
- ⚠️ Traduction Chrome du site : lire le code et les noms d'API en anglais.

### Vision SaaS — discussion produit

Origine de la reconversion : outil de recherche des besoins visuels pour son groupe (~80 opticiens). Enjeux RGPD / données de santé / hébergement HDS posés. Trois architectures (fiche complète · rien stocké · **pseudonymisée, pressentie par Frédéric**). À trancher à la conception, avec le DPO du groupe.
📄 **Fiche : `vision-saas.md`** dans les documents du projet.

### Installation — `nextjs-dashboard`

- `npx create-next-app@latest . --example "…/starter-example" --use-pnpm` (dossier déjà créé → `.`).
- 🔴 → 🟢 `ERR_PNPM_IGNORED_BUILDS` (`bcrypt`, `sharp`) → `pnpm approve-builds` → `pnpm install` → `pnpm dev`. Cause comprise (scripts d'installation bloqués par sécurité). Fichier où l'autorisation est inscrite : **non vérifié** (probablement `pnpm-workspace.yaml`).
- Versions lues : **Next.js 16.0.10** (Turbopack), **Tailwind 3.4.17** (v3 dans le starter : `@tailwind base/components/utilities`, `tailwind.config.ts` — on ne met pas à jour), **TypeScript 5.7.3**. Node 24 ✅ (minimum 20.9, doc vérifiée).
- Erreur `baseUrl` deprecated → **« TypeScript: Select TypeScript Version → Use Workspace Version »** (recommandé par la doc), erreur disparue. Différence version embarquée de VS Code / version du projet comprise après explication.
- ⚠️ Ne jamais lancer `npm i` dans ce projet (avertissement `baseline-browser-mapping` ignoré).

### Chapitres 01 → 03 lus, 01 et 02 appliqués

- Visite guidée de l'arborescence (`app/`, `.next/`, `next.config.ts`, `.env.example`, configs) 🟢 compris.
- Chapitre 02 — questions traitées :
  - `RootLayout` (`app/layout.tsx`) : exporté mais importé **par Next.js** (fichiers à noms réservés, `export default` obligatoire) 🟢 compris.
  - **CSS Modules** (`.module.css` → objet, classes renommées) : 🆕 jamais vu, cours donné 🟡.
  - Pourquoi pas `cn(styles.x, "…")` : `twMerge` ne connaît que Tailwind + CSS hors layer gagne toujours en v4 → **la solution au « je ne veux pas répéter mes classes » est le composant** 🟢 compris (« dommage qu'il faille un composant pour du CSS »).
  - Sélecteur d'attribut `input[type='number']` 🟢 · forme objet de `clsx` (`'classes': condition`) 🟡 neuve, `cn` l'accepte aussi.
  - `Button` : `interface … extends React.ButtonHTMLAttributes<HTMLButtonElement>` + `{ children, className, ...rest }` + `{...rest}` sur la balise 🟢 compris · `children` (`ReactNode`) vs `className` (`string`) 🟢. Vérification F12 « `children` optionnel dans le type de base » : **non faite**.
- Chapitre 03 (polices et images) : **lu, questions préparées pour la S165**.

---

**Niveaux** : Provider fabrique / ne lit pas 🔴 (mardi soir) → 🟢 à froid · event loop 🟢 (N+2 tenu) · `memo` raison 🟢 à froid · pnpm 🟢 compris · structure d'un projet Next.js 🟢 compris · CSS Modules 🟡 · forme objet `clsx` 🟡 · `extends` sur une interface + `ButtonHTMLAttributes` 🟢 compris (lecture) · rest + spread de props 🟢.

**🆕 Notions ouvertes ce jour** : Next.js (App Router, fichiers à noms réservés, `layout.tsx` racine) · pnpm (`-g`, `approve-builds`) · CSS Modules · `@tailwind` (v3) · forme objet de `clsx` · `interface extends` un type React.

**✅ Dettes soldées** : aucune (images responsives : chapitre 03 lu, pratique à venir).

**⚠️ Mes erreurs**

**🔄 Cycle de reprise** : event loop → N+5 ≈ S167 · Provider → recroiser une fois sur autre code · `memo` → recroiser une fois · container queries → N+2 ≈ S165 (test 2 `md:` sans `@` toujours non confirmé) · CSS Modules → un exercice dans `nextjs-atelier`.

**🔄 Rotation** : **entrent** — **`data-*` / `dataset` / sélecteur `[data-…]` : mini-cours + révision (demande explicite de Frédéric, « il s'échappe »)** · forme objet de `clsx` · CSS Module vs composant + `cn`. **Restent en priorité haute** — Provider (fabrique, ne lit pas) · `memo` · `useReducer` à écrire.

**⏭️ Prochaine étape — S165**
1. Ouverture : énergie → mini-rappel + révision `data-*` → récap S164.
2. Questions de Frédéric sur le chapitre 03 (polices, `<Image>`).
3. **Relier `nextjs-dashboard` à un dépôt GitHub** + mise en route sur le second PC (pnpm global à installer, puis installation des dépendances).
4. Chapitre 04 (layouts et pages) · container queries N+2 si le temps le permet.

## Session 165 — Révision `data-*` + chapitre 03 (polices, images) + dépôt GitHub + chapitre 04

**Durée** : ~2h. Énergie bonne. Pas d'arrêt net.

---

### Mini-rappel + révision `data-*` (3 items, indépendants)

Mini-cours donné en ouverture (demande S164) : attribut libre, valeur toujours chaîne, `setAttribute` / `getAttribute` (`null`) vs `dataset` (`undefined`), conversion `data-monture-id` ↔ `dataset.montureId`, sélecteur `[data-…]`, usage en délégation.

- **Prédire — `dataset`** 🟢 : 4/4 juste (`"12"`, `"string"`, `"rupture"`, `undefined`), conversion camelCase comprise.
- **Écrire — délégation** 🟡 : bloqué, débloqué en deux indices. (1) `e.getAttribute` au lieu de `e.target.getAttribute` (l'événement ≠ l'élément). (2) Tentative sans `instanceof` → `Property 'getAttribute' does not exist on type 'EventTarget'` : hiérarchie `EventTarget → Node → Element → HTMLElement → HTMLButtonElement` expliquée, `instanceof` = filtre **et** narrowing. Version finale (`Supprimer ${id}`, `!` au lieu de `?.`) **non rendue**.
- **Écrire — sélecteur CSS** 🟡 : `[data-stock="rupture"] li` (l'espace crée un descendant) → corrigé en `li[data-stock="rupture"]` après une question.

### Récap S164 donné en ouverture.

### Chapitre 03 — questions traitées (doc `next/font` + chapitre vérifiés)

- `next/font` vs `@import` de Google Fonts : polices téléchargées au build et auto-hébergées, aucune requête vers Google (performance, CLS, vie privée / RGPD) 🟢 compris.
- Lusitana : `weight` **obligatoire** pour une police non variable, `subsets` accepté (lecture erronée du message d'erreur) 🟢 compris. Bon réflexe : erreurs TS + `Ctrl+Espace` pour trouver les options.
- `.className` = propriété de l'objet renvoyé par la fonction de police (même idée que `styles.x` d'un CSS Module) 🟢.
- `hidden` / `md:block` sur deux images : coût faible ; erreur du cours relevée (`hidden` = `display: none`, l'élément reste dans le DOM) ; solution pro = *art direction* (`<picture>`, `getImageProps`, de mémoire) → à voir sur le SaaS (dette images responsives, non soldée).
- Lectures recommandées triées : docs Next.js images / polices en survol · MDN plus tard · SEO au chapitre 15.

### Dépôt GitHub — `nextjs-dashboard`

- `git status` → pas encore de dépôt (installation interrompue par l'erreur pnpm). `.gitignore` vérifié : `node_modules`, `.next`, **`.env` et `.env*.local` ignorés**, `.env.example` versionné ✅.
- Question de Frédéric : peut-on publier un code qui n'est pas à soi ? → dépôt `vercel/next-learn` sous **licence MIT** (source vérifiée) : publication autorisée en conservant la mention → ligne d'attribution ajoutée au README. Ne pas présenter le dashboard comme un projet personnel dans le portfolio.
- `README.md` supprimé par erreur avant le premier commit → recréé depuis la conversation.
- `git init` → commit → dépôt créé → `branch -M main` / `remote add origin` / `push -u` ✅. Les trois commandes réexpliquées (🟡 : le `<URL du dépôt>` a été pris au pied de la lettre).
- `pnpm install --frozen-lockfile` **vérifié dans la doc pnpm** : refuse d'installer si le lockfile n'est plus synchronisé, ne le réécrit pas. **Rituel deux machines** pour ce projet : `git pull` → `pnpm install --frozen-lockfile` → `pnpm dev`. Second PC : pas encore fait. Contenu de `pnpm-workspace.yaml` : non vérifié.
- `pnpm start` lancé par erreur → `dev` (développement) / `build` (fabrique) / `start` (sert le build) expliqués 🟢.

### Chapitre 04 (layouts et pages)

- `app/dashboard/page.tsx` créé → `/dashboard` fonctionne après avoir retiré un `console.log(document.title)`.
- 🆕 **Server Component par défaut** : un composant de `app/` s'exécute sur le serveur, pas de `document` ni de `window` 🟡 (premier contact, approfondi plus loin dans le cours).
- Chapitre lu en entier. Application complète et questions : **S166**.

---

**Niveaux** : `dataset` 🟢 · délégation + narrowing `EventTarget` 🟡 · sélecteur d'attribut sur l'élément lui-même 🟡 · `next/font` 🟢 compris · `git init` → `push -u` 🟢 (avec guidage) · `dev` / `build` / `start` 🟢 · routes par dossiers 🟢 · Server Component 🟡.

**🆕 Notions ouvertes ce jour** : `next/font` (police variable / non variable, `weight`, `subsets`, `.className`) · licence MIT · `--frozen-lockfile` · `next build` / `next start` · routage par dossiers · Server Component (premier contact).

**✅ Dettes soldées** : aucune.

**⚠️ Mes erreurs**


**🔄 Cycle de reprise** : container queries N+2 **non joué** → S166 · event loop → N+5 ≈ S167 · Provider et `memo` → recroiser une fois · `data-*` (délégation) → recroiser.

**🔄 Rotation** : **entrent** — délégation + `instanceof` (filtre et narrowing) · hiérarchie `EventTarget → Element → HTMLButtonElement` · sélecteur `élément[attribut="valeur"]` vs `[attribut] élément` · police variable / non variable (`weight`). **Restent en priorité haute** — Provider · `memo` · `useReducer` à écrire.

**⏭️ Prochaine étape — S166**
1. Révision éclair (container queries N+2 · délégation · une notion ancienne).
2. Questions de Frédéric sur le chapitre 04, puis application complète (layouts).
3. Chapitre 05 (navigation).
4. Second PC dès qu'il travaille dessus : clone → pnpm global → `pnpm install --frozen-lockfile`.

## Session 166 — Révision + chapitres 04-05 (routes, layouts, `Link`, `"use client"`) + création de `nextjs-atelier` + premier exercice de reprise

**Durée** : ~3h (vendredi). Énergie bonne. Pas d'arrêt net.

---

### Révision éclair (3 items, indépendants)

- **Prédire — container queries (N+2)** 🟢 : `@md:` en colonne (conteneur 256 px < 448 px), `md:` en ligne (écran 1200 px). **Test « `md:` sans `@` » enfin confirmé.** Question posée : pourquoi `md` ne vaut pas la même chose → deux échelles distinctes, écran / conteneur.
- **Déboguer — délégation** 🟡 : `instanceof HTMLButtonElement` posé seul ✅, mais `getAttribute("commande")` au lieu de `"data-commande"` (oubli reconnu) et **`if (id === "C13")` encore là** : 2ᵉ fois qu'il code la valeur du test au lieu du cas général (voir rotation).
- **Écrire — reducer `stockReducer`** 🟢 : juste du premier coup (`switch`, objet complet, union couverte sans `default`).

### Chapitre 04 (layouts et pages) — question de fond

- « Personne n'importe le layout : comment Next.js sait-il qui est `{children}` ? » → **forme longue donnée** : Next.js lit l'adresse, descend dans les dossiers, importe les `export default` de `layout.tsx` / `page.tsx` et les **emboîte en JSX** (`<RootLayout><DashboardLayout><Page /></DashboardLayout></RootLayout>`) → `children` = ce qui est entre les balises, comme son `<Dialog>`. Tableau de correspondance React Router ↔ Next.js (`<Outlet>` ↔ `{children}`, `<Route index>` ↔ `page.tsx` du dossier) + *partial rendering* 🟢 compris.

### Chapitre 05 (navigation)

- Dashboard : `"use: client"` (faute de frappe) → erreur « needs usePathname… Server Component » → corrigé seul après un indice.
- Questions traitées : `<Link href>` (Next.js) vs `<Link to>` (React Router), préchargement des liens 🟢 · `usePathname()` renvoie la chaîne seule, pas d'équivalent de `NavLink` (lien actif fait à la main) 🟢 · **`"use client"`** : frontière (le fichier et ses imports), hooks + événements autorisés, Client Component aussi pré-affiché par le serveur (`document` → `useEffect`), **à placer le plus bas possible** 🟢 compris / 🟡 appliqué (voir exercice).
- Chapitres 04 et 05 lus et appliqués dans `nextjs-dashboard`.

### `nextjs-atelier` — création

- 1ʳᵉ création **dans** `nextjs-dashboard` (terminal resté dans le mauvais dossier) → supprimé et recréé depuis `Repo GitHub` ✅.
- `create-next-app` sans `--yes` (questions expliquées : `src/` = emballage facultatif, alias `@/` = depuis la racine, `AGENTS.md`, Cache Components). Réglages recommandés acceptés.
- `package.json` comparé seul avec `projet-examen-blanc` : **Next.js 16.5.0, Tailwind 4.3.3** (v4, `@tailwindcss/turbopack`), TypeScript 5, `eslint-config-next`, champ `"packageManager": "pnpm@12.25.1"`, versions exactes 🟢 compris.
- `git init` + premier commit faits par `create-next-app` → dépôt GitHub `nextjs-atelier` créé, push ✅.
- **Prettier + `prettier-plugin-tailwindcss`** : `pnpm add -D --save-exact …` (traduction npm → pnpm : `install` → `add`) + `.prettierrc` avec `tailwindStylesheet: "./app/globals.css"` (rôle de la ligne expliqué : tokens `@theme` en v4). Tri vérifié : **non confirmé**. `clsx` ajouté par Frédéric.
- **Mises à jour** (pnpm 12.26 disponible, `create-next-app`, `eslint` obsolète) : non faites. Règle posée : entre deux séances, sur les deux PC le même jour, par la même voie que l'installation (`npm install -g pnpm@latest`), **jamais le script `Invoke-WebRequest | Invoke-Expression`**. Paquets du modèle Next.js : on n'y touche pas.

### Exercice de reprise (chapitres 04-05) — routes `/dashboard`, `/dashboard/montures`, `/dashboard/clients`

- `export default` manquant (layout, puis page) → **pourquoi `default`** : Next.js importe ces fichiers sans connaître le nom de la fonction ; exception imposée par le framework, export nommé partout ailleurs 🟢 compris.
- `page.tsx` obligatoire seulement pour qu'une adresse existe · `layout.tsx` facultatif et hérité (sauf le layout racine) 🟢.
- ESLint `react/no-unescaped-entities` (apostrophes dans le JSX) → apostrophe typographique `’` ou `{"…"}`.
- **Résultat** : fonctionne (lien actif en rouge via `usePathname` + forme objet de `clsx`, réutilisée seul ✅, barre absente de `/`, `===` exact).
- **À reprendre (S167)** : `"use client"` posé sur **tout le layout** → sortir la `<nav>` dans un composant client séparé, le layout redevient Server Component · trois `<Link>` identiques → tableau + `.map()` · `location` → `pathname` (suggestion).
- Questions sur l'arborescence du cours : un dossier de `app/` n'est une adresse que s'il contient `page.tsx` ou `route.ts` · `ui/` (*User Interface*, composants à l'écran, choix de nommage = `components/`) · `lib/` (fonctions sans JSX, cf. `formatEuro`) · `seed/` et `query/` = **routes d'API** (`route.ts` renvoie des données) · `page.tsx` + `route.ts` dans le même dossier = conflit 🟢 compris.

---

**Niveaux** : container queries 🟢 (N+2 tenu) · délégation 🟡 · reducer 🟢 · emboîtement des layouts 🟢 compris · `Link` / `usePathname` 🟢 · `"use client"` 🟢 compris / 🟡 placement · `export default` des fichiers réservés 🟢 · `page.tsx` vs `route.ts` 🟢 compris (lecture) · `pnpm add` 🟢 · forme objet de `clsx` 🟢 (réutilisée seule).

**🆕 Notions ouvertes ce jour** : `"use client"` / Server Component vs Client Component · `<Link href>` et préchargement · `usePathname` · `route.ts` (routes d'API, lecture) · `src/` · alias `@/` · `react/no-unescaped-entities`.

**✅ Dettes soldées** : aucune.

**⚠️ Mes erreurs**

**📌 Décision de Frédéric** : `nextjs-atelier` fonctionnera comme `projet-vite-local` → **un accueil routé qui liste les exercices, une notion = un dossier de route + son `page.tsx`**. L'exercice actuel est à réorganiser en ce sens. Rappel : noms de dossiers en minuscules (`exercice-use-reducer/`), puisqu'ils deviennent des adresses et que Vercel construit sous Linux.

**🔄 Cycle de reprise** : container queries → N+5 ≈ S168 · event loop → N+5 ≈ S167 · notions Next.js des chapitres 01-05 → N+2 ≈ S168 · Provider et `memo` → recroiser une fois · délégation → recroiser.

**🔄 Rotation** : **entrent** — `"use client"` (frontière, placement le plus bas) · `export default` obligatoire dans `page.tsx` / `layout.tsx` (et pourquoi) · `page.tsx` vs `route.ts` · `usePathname` + lien actif · 🔴 **coder le cas général, pas la valeur du test** (`if (id === "C13")`, deux fois en deux jours). **Restent en priorité haute** — Provider · `memo` · `useReducer` · délégation + `instanceof`.

**⏭️ Prochaine étape — S167 (nouvelle conversation)**
1. Ouverture : énergie → révision éclair (event loop N+5, notions Next.js, délégation) → **rappel du fonctionnement des chapitres 01 à 05** (demande de Frédéric).
2. Finir l'exercice : navigation en composant client séparé + tableau de liens + `.map()`.
3. Réorganiser `nextjs-atelier` en accueil routé (une notion = un dossier + `page.tsx`).
4. Chapitre 06 (base de données) : compte Vercel, choix et tarifs du fournisseur à vérifier ensemble, question de la visibilité du déploiement.
5. Hors séance : mise à jour de pnpm sur les deux PC · second PC (clone + `pnpm install --frozen-lockfile`) pour les deux projets.

## Session 167 — Révision + rappel chapitres 01-05 + fin de l'exercice de navigation + réorganisation de `nextjs-atelier`

**Durée** : ~2h15 (samedi, 13h-17h avec pause). Énergie bonne. Arrêt volontaire avant le chapitre 06.

**🎹 Raccourci** : `Ctrl+Alt+↓` / `↑` **utilisé en réel** (vendredi), jugé très pratique → **adopté**. Prochain raccourci : sur un besoin réel exprimé en séance.

---

### Révision éclair (3 items, indépendants)

- **Prédire — event loop (N+5)** 🟢 : `1 3 6 4 5 2` juste du premier coup. **Cycle fermé.**
- **Déboguer — Next.js** 🟢 : `"use client"` manquant (hooks + `onClick`) et `export default` manquant, trouvés tous les deux avec la raison. Formulation juste : un Client Component tourne aussi côté serveur (pré-affichage).
- **Écrire — délégation** 🟢 : `instanceof HTMLButtonElement`, `getAttribute("data-verre-id")` complet, **cas général** (plus de valeur de test codée en dur). Reste : `?.` au lieu de `!` sur un `querySelector` de HTML écrit soi-même (garantie structurelle).

### Rappel des chapitres 01 à 05 (demande de Frédéric)

Donné en tableau par chapitre. Aucune question en retour.

### Polices : `.variable` / `.className` / `@theme inline` — 🔴 bloqué, mis de côté à sa demande

- Découvert dans `nextjs-atelier` : la page s'affichait en **Arial**, parce que la règle `body { font-family: Arial… }` du modèle (hors layer) gagnait sur Tailwind. Constat vérifié par Frédéric dans F12. Suppression de la ligne : donnée, non confirmée.
- **Non compris** malgré cinq explications : d'où vient `.variable`, la différence avec `.className`, `@theme inline`, d'où sort `--font-sans`. Frédéric : « je n'arrive pas à visualiser le chemin ».
- Ressources fournies (Vercel Academy, doc `next/font`, doc Tailwind « Theme variables ») : refusées, trop longues pour un seul point.
- **À reprendre plus tard, uniquement par l'observation** : F12 sur `<html>` (la classe `__variable_…` et la variable `--font-geist-sans` dans Styles) → `<body>` → Computed `font-family`, avant / après. **Pas de nouvelle explication écrite.**

### Exercice de navigation — terminé 🟢

- Nav sortie dans `app/ui/NavDashboard.tsx` (`'use client'`, export nommé), **layout redevenu Server Component** 🟢.
- Tableau `LINKS` hors du composant + `.map()` + `key` fait **dans la foulée sans qu'on le demande** 🟢.
- Retouches faites : `<nav>` déplacé dans le composant (au lieu d'une `<section>` dans une `<nav>`) · `href` au lieu de `pathname` dans `LINKS`.

### Réorganisation de `nextjs-atelier`

- Renommage du dossier bloqué par **`EPERM`** (serveur `pnpm dev` actif et/ou OneDrive) → dossiers imbriqués par erreur, remis en place avec guidage. Pas de retour Git nécessaire (`NavDashboard.tsx` n'était pas commité : danger signalé avant toute commande).
- **Alias `@/app/ui/…`** utilisé pour qu'un import ne casse plus quand on déplace un dossier 🟢.
- Questions traitées : un layout s'applique à son dossier et aux sous-dossiers (d'où un dossier par exercice) 🟢 · des `<Link>` simples fonctionnent dans un Server Component, mais pas `usePathname` 🟢 · 🆕 **`metadata`** (`title`, `description` → `<head>`, Server Component uniquement, type `Metadata`) 🟡 lecture.
- Accueil `app/page.tsx` écrit (Server Component, `<Link>` vers `/dashboard`). Remarques : `{"…"}` utile seulement avec une apostrophe · `ring-white` / `hover:bg-white/20` invisibles en mode clair.
- **📌 Organisation finale non tranchée par Frédéric** : page qui regroupe les exercices, menu déroulant ou recherche sur l'accueil + bouton « home » discret. À improviser au fil des exercices. Remarque juste de Frédéric : l'atelier routé est déjà un exercice de routage, inutile d'en garder un dossier à part.
- ⚠️ Dépôts dans `OneDrive\Bureau\` : source des blocages `EPERM` (et OneDrive synchronise `node_modules`). Déplacement hors OneDrive = **séance dédiée avec sauvegarde vérifiée**, jamais en marge d'une séance.

---

**Niveaux** : event loop 🟢 (cycle fermé) · `"use client"` / `export default` 🟢 · délégation 🟢 (cas général tenu) · `"use client"` le plus bas possible 🟢 (appliqué) · lien actif avec `.map()` 🟢 · alias `@/` 🟢 · `metadata` 🟡 · `next/font` `.variable` / `@theme inline` 🔴 non compris.

**🆕 Notions ouvertes ce jour** : `metadata` / `Metadata` · `.variable` de `next/font` + `@theme inline` (vus, non compris) · erreur `EPERM` sous Windows.

**✅ Dettes soldées** : aucune.

**⚠️ Mes erreurs**
- **Polices** : quatre explications de plus en plus denses (mécanisme, forme longue, tableaux de 7-8 lignes) sur un point secondaire. Ça a fait monter l'agacement jusqu'à « ça me soûle ». Erreur connue : sur une notion abstraite qui ne passe pas, ajouter du mécanisme empire la confusion. **Correctif** : au 2ᵉ échec, passer à l'observation dans F12, ou proposer de mettre le sujet de côté s'il ne bloque pas l'avancée. Un tableau demandé « synthétique » = 4 lignes maximum, un seul fil suivi.
- Consigne de réorganisation lancée sans prévenir qu'un renommage de dossier se fait **serveur arrêté**.

**🔄 Cycle de reprise** : notions Next.js 01-05 → N+2 ≈ S168 (déjà bien tenues en ouverture) · container queries → N+5 ≈ S168 · Provider et `memo` → recroiser une fois · `"use client"` placement → recroiser sur un autre composant.

**🔄 Rotation** : **entrent** — `?.` vs `!` sur un `querySelector` de HTML versionné · `metadata` · un layout couvre son dossier et ses sous-dossiers. **Sort** — coder le cas général (tenu à froid). **Restent en priorité haute** — Provider · `memo` · `useReducer` à écrire.

**⏭️ Prochaine étape — S168**
1. Ouverture : énergie → révision éclair (container queries N+5, notions Next.js, une notion ancienne).
2. Chapitre 06 (base de données) : compte Vercel (Hobby), choix et tarifs du fournisseur **à vérifier ensemble dans la doc**, question de la visibilité du déploiement.
3. Polices **seulement si Frédéric le demande** : par l'observation F12, pas par l'explication.
4. Hors séance : mise à jour de pnpm sur les deux PC · second PC (clone + `pnpm install --frozen-lockfile`) pour les deux projets · supprimer la ligne Arial de `globals.css` si ce n'est pas fait.

## Session 168 — Révision + chapitre 06 (Vercel, base Neon, seed, requête) + mise en route du PC fixe

**Durée** : ~1h50 (dimanche, 10h20-12h10) + ~15 min samedi soir (PC fixe). Énergie bonne. Arrêt volontaire, chapitre terminé.

---

### Samedi soir — mise en route du PC fixe

- **pnpm installé avec `npx get-pnpm`**, la méthode « npm » recommandée sous Windows par la **doc pnpm (vérifiée à l'écran)**. Ma commande `npm install -g pnpm@…`, donnée de mémoire, était périmée.
- `pnpm` introuvable au début : le terminal intégré garde l'ancien `PATH` → il faut fermer et rouvrir VS Code entièrement.
- **Version 12.25.1** = celle du champ `packageManager` de `nextjs-atelier` → les deux PC sont alignés ✅. (`pnpm --v` n'existe pas : `-v` ou `--version`.)
- `nextjs-atelier` cloné sur le fixe. Installation de `nextjs-dashboard` sur le fixe : **non confirmée**.

### Révision éclair (3 items, indépendants)

- **Prédire — container queries (N+5)** 🟢 : colonne / `gap-4` / `text-xl`, juste. **Cycle fermé.**
- **Prédire — routes Next.js (N+2)** 🟢 / 🟡 : `/clients` sans `page.tsx` → rien ✅ · `route.ts` → données, pas une page ✅ · **layouts emboîtés** : réponse écrite « le layout de `app` » seulement (celui de `stock/` oublié). Frédéric affirme l'avoir compris → validé, à **recroiser une fois**.
- **Prédire — closure** 🟢 : `1 2 1 3`, juste.

### Chapitre 06 — base de données (doc du chapitre vérifiée sur nextjs.org)

- **Vercel** : compte déjà créé avec GitHub (plan Hobby). Double authentification activée seul (extension d'authentification dans Chrome + **6 codes de secours** : rôle expliqué, à ranger hors de tout dépôt et de toute conversation). À vérifier plus tard : l'éditeur de l'extension, et une application sur téléphone plutôt qu'un code généré dans le même navigateur.
- **Application GitHub de Vercel** limitée au seul dépôt `nextjs-dashboard` (dépôt **privé**) ✅.
- **Premier déploiement public** (`….vercel.app`, données fictives, code privé) : **décision de Frédéric**, « commencer doucement à se rendre public ». Déploiement réussi en 33 s.
- **Fournisseur** : rôle d'un fournisseur expliqué (il fait tourner PostgreSQL ; Vercel sert d'intermédiaire avec sa Marketplace). Neon et Supabase comparés sur leurs offres gratuites (**tarifs vérifiés aujourd'hui**). **Neon choisi pour le cours** (pas de pause après une semaine d'inactivité, héritier de Vercel Postgres — de mémoire). Supabase gardé pour un de ses propres projets. Idée posée : c'est **PostgreSQL et le SQL** qui comptent sur un CV, pas le fournisseur, et le choix se fait **par projet**.
- Produits Vercel (Global Config, Blob) vs partenaires de la Marketplace : expliqués 🟢.
- Réglages : région **Washington D.C. (iad1)** comme le cours · **Managed Better Auth désactivé** (le cours fait sa propre authentification) · Realtime désactivé · offre **Free** · base `nextjs-dashboard-db` · **préfixe `POSTGRES`** (confirmé ensuite par `process.env.POSTGRES_URL` dans le code) · Sensitive activé · environnement Development ajouté : **non confirmé**.
- `.env` créé en **renommant** `.env.example` (comme le cours) → `git restore .env.example` fait. `git status` : `.env` absent ✅.
- **Seed** : `Database seeded successfully` ✅ · **Requête `/query`** : montant `666` et nom du client ✅.
- `app/seed/route.ts` **pas encore supprimé** (phrase du cours non repérée).

### 🔴 Ressenti : « TRÈS abstrait »

Le chapitre est vécu comme « choisir une base et comprendre Vercel ». Le code de `app/query/route.ts` (`postgres(...)`, requête SQL dans un template literal, `GET`, `Response.json`) n'est **pas compris**. Demande explicite : **réexplication en ouverture de la S169**.

---

**Niveaux** : container queries 🟢 (cycle fermé) · routes et `page.tsx` 🟢 · layouts emboîtés 🟡 (à recroiser) · closure 🟢 · rôle d'un fournisseur de base de données 🟢 compris · Vercel (déploiement, variables d'environnement) 🟡 · `.env` / `.env.example` / `.gitignore` 🟢 · route d'API `GET` + requête SQL 🔴 lecture non comprise.

**🆕 Notions ouvertes ce jour** : Vercel (projet, déploiement de production, Storage, Marketplace, variables d'environnement par environnement) · Neon · seed (amorçage) · `postgres` + requête SQL en template literal · `export async function GET()` + `Response.json` · double authentification et codes de secours.

**✅ Dettes soldées** : aucune.

**⚠️ Mes erreurs**
- **Recommandation de fournisseur en zigzag** (Neon → Supabase → Neon), sans avoir d'abord posé le critère décisif : c'est le projet du cours, pas le sien, donc la tranquillité compte plus que la cohérence avec la feuille de route. **Correctif** : poser le critère avant de recommander, puis recommander une seule fois.
- **Installation de pnpm donnée de mémoire** (`npm install -g`) alors que la doc pnpm 12 recommande `npx get-pnpm`. Règle connue : une procédure d'installation se vérifie dans la doc avant d'être donnée.

**🗑️ Instructions à mettre à jour**
- §2 / §10 (rituel deux machines) : pour les projets Next.js, c'est `git pull` → `pnpm install --frozen-lockfile` → `pnpm dev` ; `npm ci` reste pour les projets Vite.
- Règle S166 « mettre à jour pnpm avec `npm install -g pnpm@latest` » : à revoir. La doc pnpm 12 indique sa propre méthode d'installation et de mise à jour (rubrique « Updating pnpm ») → **vérifier dans la doc** avant la mise à jour sur les deux PC.
- §4 Phase 1 (« Déploiement public et LinkedIn repoussés ») : **premier déploiement public fait** (S168, dashboard du cours).

**🔄 Cycle de reprise** : container queries ✅ fermé · notions Next.js 01-05 → N+5 ≈ S171 · layouts emboîtés → recroiser · Provider et `memo` → recroiser une fois · route d'API `GET` → réexplication S169, puis rejouer.

**🔄 Rotation** : **entrent** — layouts emboîtés (plusieurs `layout.tsx` sur un même chemin) · rôle de `.env` / `.env.example` / `.gitignore`. **Restent en priorité haute** — Provider · `memo` · `useReducer` à écrire.

**⏭️ Prochaine étape — S169**
1. Ouverture : énergie → **réexplication du chapitre 06** (le trajet : site sur Vercel → variable `POSTGRES_URL` → base Neon) **et de `app/query/route.ts` ligne par ligne**, en partant de `fetch` / `async` / `try`-`catch`.
2. **`app/seed/route.ts`** : expliquer ce qu'il fait et pourquoi le supprimer (route publique déployée, inutile une fois la base remplie) → suppression + commit.
3. Révision éclair (layouts emboîtés, une notion ancienne).
4. Chapitre 07 (récupération des données).
5. Hors séance : installer `nextjs-dashboard` sur le PC fixe (clone + `pnpm install --frozen-lockfile` + créer son `.env`, que Git ne transporte pas) · ranger les codes de secours Vercel · supprimer la ligne Arial de `globals.css` dans `nextjs-atelier` si ce n'est pas fait.

## Session 169 — Réexplication du chapitre 06 (trajet, `route.ts`) + suppression du seed + base de données / SQL de zéro + révision + chapitre 07

**Durée** : ~2h d'échange + lecture du chapitre 07 et exercice seul l'après-midi. Énergie bonne. Arrêt volontaire.

**🎹 Raccourci** : non abordé.

---

### Révision éclair (3 items, indépendants)

- **Prédire — layouts emboîtés** 🟢 : `/dashboard/montures` (Root > dashboard > montures > page) et `/dashboard/clients` (sans le layout de `montures/`), juste. **Recroisement fait, cycle fermé.**
- **Prédire — `memo` à froid** 🟢 : seul `Badge Promo` se rend, raison juste (`rouge` recréé à chaque rendu / `BLEU` hors composant). Rechute S163 levée.
- **Écrire — `Object.entries` + `for...of`** 🟢 : deux versions justes, la seconde avec `[model, quantite]` déstructuré dans le `for...of` (dette chaude tenue).

### Chapitre 06 — réexpliqué (demande S168)

- **Trajet** navigateur → `route.ts` (`GET`) → `POSTGRES_URL` (`.env` en local / variables Vercel en ligne) → Neon → `Response.json` 🟢 compris. Prédiction juste : mauvaise URL → `catch` → statut 500.
- **`app/query/route.ts` ligne par ligne** : `postgres` (paquet), `process.env` (serveur uniquement), `!`, objet d'options `ssl`, `GET` = export nommé réservé, `Response.json` (face serveur de `res.json()`), `try` / `catch` + 500 🟢 compris (lecture).
- **Tagged template `` sql`…` ``** 🔴 non compris (injection SQL expliquée trop tôt) → **mis de côté** : retenir « envoyer ce SQL à la base » + `await` comme `fetch`. Le pourquoi reviendra avec une variable dans la requête.
- **`app/seed/route.ts`** : rôle compris avec une image (livraison du stock de départ, porte donnant sur la rue) 🟢. Phrase du cours **vérifiée** : « Once completed, you can delete this file ». Suppression : « ça marche » ; commit, push et 404 en ligne **à confirmer**.

### Base de données / SQL — de zéro (aucune base backend)

- Base = classeur de tables (colonnes / lignes), partagée, contrairement au `localStorage` · base **relationnelle** = tables reliées par des identifiants (`customer_id` → `customers.id`) 🟢 compris.
- **PostgreSQL** (l'entrepôt) / **SQL** (la langue) / **postgres.js** (le téléphone) · **ORM** = Object-Relational Mapping, Prisma = traducteur JS → SQL 🟢 compris (lecture).
- `SELECT` / `INSERT` / `UPDATE` / `DELETE` ↔ `filter` / `map` / spread · `SELECT … FROM … WHERE` traduit en `filter` + `map`.
- **Exercice** 🟡 : bonnes lignes sélectionnées ✅, mais la colonne du filtre (`marque`) ajoutée au résultat → **`WHERE` choisit les lignes, `SELECT` les colonnes**. `JOIN` mis de côté.
- Questions de Frédéric : faut-il apprendre le SQL (oui, le socle, connu des devs pro même avec un ORM), est-ce long (socle court, l'expertise vient avec le temps).

### Chapitre 07 — lu

- **Exercice de fin (`await` dans un Server Component) fait seul** ✅. Code Next.js compris ; **SQL et Postgres « trop flous », « très abstraits »**.
- Expliqué : avant, `fetch` appelait le serveur de quelqu'un d'autre (qui parlait SQL à sa base) ; maintenant, on écrit ce serveur, et le Server Component appelle la base **sans `fetch`**. Cap du cours : lire les données, puis créer / modifier / supprimer, puis authentification. Ressenti : « compris un peu mieux ».
- Reprise ensemble des questions faite. Le cours fournit le SQL sans l'enseigner : savoir lire `SELECT … FROM … WHERE` suffit pour l'instant.

### Point sur le calendrier

- **Estimation du reste de la Phase 2 (estimation de Claude, non mesurée)** : ≈ 145 à 195h (fin du cours Next.js · SQL + Prisma + Supabase + authentification · Zod + RHF · shadcn/ui · **SaaS 60 à 90h** · tests · déploiement + CI + Sentry · Figma) → **fin février – mi-mars 2027** à 15-18h / semaine. **Le 31 janvier ne tiendra pas.** Recalcul prévu en fin de bloc base de données + authentification.
- ~490h de formation au total (estimé).
- **Frédéric** : vise le **20 avril 2027** (un an de formation) pour **commencer à prospecter**. Fatigue exprimée : « le rythme est très intense et je commence à fatiguer de tous ces efforts sans savoir si ça pourra payer ».

---

**Niveaux** : layouts emboîtés 🟢 (cycle fermé) · `memo` raison 🟢 à froid · `[cle, valeur]` dans un `for...of` 🟢 · trajet route d'API → base 🟢 compris · `route.ts` 🟢 compris (lecture) · tagged template 🔴 mis de côté · base de données / relationnel / ORM 🟢 compris (lecture) · `SELECT` / `WHERE` 🟡 · Server Component qui lit la base 🟢 compris (exercice seul) · SQL en général 🔴 ressenti abstrait.

**🆕 Notions ouvertes ce jour** : base relationnelle · SQL (`SELECT` / `FROM` / `WHERE`, les quatre verbes) · PostgreSQL / postgres.js · ORM / Prisma (de nom) · tagged template (vu, non compris) · injection SQL (de nom) · récupération de données dans un Server Component (chapitre 07).

**✅ Dettes soldées** : aucune.

**⚠️ Mes erreurs**
- **SQL et tagged template expliqués comme si la notion de base de données était acquise**, alors que Frédéric part de zéro en backend. **Correctif** : pour toute notion backend, poser d'abord ce que c'est, à quoi ça sert et une image, avant la première ligne de code. Une seule nouveauté à la fois.
- Suppression du seed présentée sans citer le cours ; vérifiée seulement après la question de Frédéric. Règle connue : qualifier la source.

**🗑️ Instructions à mettre à jour**
- §3 / §4 : cap « fin de Phase 2 au 31 janvier 2027 » → estimation fin février – mi-mars 2027, recalcul en fin de bloc base de données + authentification ; objectif de Frédéric : prospection dès le 20 avril 2027.
- §4 Phase 2 : ajouter explicitement **« SQL de base »** avant Prisma dans l'ordre de la Phase 2.

**🔄 Cycle de reprise** : layouts emboîtés ✅ fermé · notions Next.js 01-05 → N+5 ≈ S171 · `SELECT` / `WHERE` → N+2 ≈ S171 · route d'API `GET` → rejouer en lecture · Provider → recroiser une fois.

**🔄 Rotation** : **entrent** — `SELECT` / `FROM` / `WHERE` (lignes vs colonnes) · trajet navigateur → route → base · Server Component qui lit la base sans `fetch`. **Restent en priorité haute** — Provider · `useReducer` à écrire · `memo` (entretien, tenu à froid).

**⏭️ Prochaine étape — S170**
1. Ouverture : énergie → **si Frédéric le souhaite**, point sur la fatigue et sur la date de prospection / candidature (point ouvert du §3, à avancer).
2. Révision éclair : `SELECT` / `WHERE` à prédire · une notion Next.js · un hook avancé ou une notion ancienne.
3. Questions restantes sur le chapitre 07, puis chapitre 08.
4. Hors séance : confirmer la 404 sur `….vercel.app/seed` · installer `nextjs-dashboard` sur le PC fixe (clone + `pnpm install --frozen-lockfile` + `.env`) · ranger les codes de secours Vercel · ligne Arial de `globals.css` dans `nextjs-atelier`.

## Session 170 — Révision (SQL, Server Component, `useReducer`) + seed vérifié en ligne + doute et calendrier + chapitres 08 et 09

**Durée** : ~2h. Énergie bonne. Arrêt volontaire.

**🎹 Raccourci** : **`Alt+F12`** (Peek Definition) proposé. utilisé à continuer.

---

### Révision éclair (3 items, indépendants)

- **Prédire — SQL `SELECT … WHERE`** 🟢 : `[{ nom: "Ultra", prix: 140 }, { nom: "Extra-fin", prix: 210 }]`, juste (lignes et colonnes). Doute sur la forme du résultat, levé : une ligne = un objet, clés = colonnes du `SELECT`.
- **Déboguer — Server Component** 🟡 : `await` dans une fonction non `async`, trouvé **après un indice** (« concentré sur le SQL »). Idée hors sujet mais juste : faire compter la base avec `COUNT(*)` plutôt que `.length`.
- **Écrire — `useReducer`** 🟢 : reducer, `useReducer`, `dispatch`, juste du premier coup (+ bouton « vider » ajouté seul). **Sort de la rotation (décision de Frédéric)**, à surveiller : il reviendra en contexte avec le SaaS.

### Route seed — terminé ✅

- Push oublié la veille (PC portable) → fait. Déploiement « Supprime la route seed » en **Ready / Production**. **404 confirmée** sur `nextjs-dashboard-virid-six-82.vercel.app/seed`.
- Première vérification sur `localhost:3000/vercel.app/seed` (mon `….vercel.app` pris au pied de la lettre, voir mes erreurs).
- Expliqué : adresse **Domains** (stable, toujours la dernière production, à partager) vs adresse **Deployment** (une version figée).

### Doute et calendrier

- Fatigue mentale et doute exprimés : marché difficile, peur de « faire tout ça pour rien ». Souhaite multiplier les projets dans le portfolio.
- Ma recommandation : **un projet phare (le SaaS optique, vrai besoin, vrais utilisateurs potentiels) + 2 ou 3 projets existants bien présentés**, plutôt que plusieurs projets nouveaux · la visibilité (GitHub public, LinkedIn, réseau optique) peut commencer avant la fin.
- **📌 Décision de Frédéric** : **séance dédiée au plan de candidature à la fin des chapitres d'apprentissage Next.js**, sous forme de brouillon de cap (« je commence à prospecter quand X est fait »), révisable ensuite.
- Estimation recalculée en comptant les révisions (+15 à 20 %) : **~165 à 225h** → plutôt **mars 2027**. Le **20 avril** (objectif de prospection) tient.

### Chapitre 08 — lu (statique / dynamique)

- Questions traitées : **mise en cache** (copie prête gardée de côté ; image : verre de stock vs verre taillé sur ordonnance) · **cookies** (rangés dans le navigateur, **envoyés au serveur à chaque requête**, contrairement au `localStorage` ; base de la connexion) 🟢 compris.
- Vérification 🟡 : a raisonné sur la fréquence de changement (catalogue → dynamique, fiche client → statique). Corrigé : **1. même page pour tous ? sinon → dynamique** · 2. ensuite, la fréquence décide de la durée en cache. Fiche client = dynamique (connexion + **données de santé**, jamais dans un cache partagé).

### Chapitre 09 — lu (streaming)

- 🔴 → 🟢 « Je recopie bêtement… je ne comprends pas le but réel de Suspense » → **but expliqué** (une page attend sa donnée la plus lente ; streaming = servir chaque plat dès qu'il est prêt).
- **`<Suspense>` ≈ ErrorBoundary pour « pas encore prêt »** (rapprochement fait par Frédéric) 🟢 · **`loading.tsx`** = nom réservé, Suspense autour de `page.tsx` (forme longue donnée), couvre le dossier et ses sous-dossiers 🟢 · **groupe de routes `(overview)`** : les parenthèses sont la convention, dossier ignoré dans l'adresse, sert à limiter `loading.tsx` à l'accueil 🟢.
- Vérification 🟡 → 🟢 : `<Suspense>` posé autour de `RevenueChart` ✅, mais **`await fetchRevenue()` laissé dans la page** (+ `>` manquant, `<loading />` en minuscule). Après un indice : **fetch déplacé dans `RevenueChart`**, plus de prop ✅. Règle retenue : **l'endroit du `await` décide de ce qui bloque**.
- Délai artificiel de 3 s dans `fetchRevenue` : rôle compris (promesse + `setTimeout`). Conseil : le garder tant qu'il sert à observer, puis le supprimer dans un commit à part (non vérifié si le cours le demande). **Pas encore supprimé.**

---

**Niveaux** : `SELECT` / `WHERE` 🟢 · Server Component `async` 🟡 (règle sue, non déclenchée sous la nouveauté) · `useReducer` 🟢 (sorti de rotation) · Domains vs Deployment 🟢 · cache 🟢 compris · cookies vs `localStorage` 🟢 compris · statique / dynamique : critère « même page pour tous » 🟡 · Suspense / streaming 🟢 compris / 🟡 placement du `await` · `loading.tsx` 🟢 · groupe de routes 🟢.

**🆕 Notions ouvertes ce jour** : mise en cache · cookies · rendu statique / dynamique · streaming · `<Suspense>` + `fallback` · squelettes · `loading.tsx` · groupes de routes `(dossier)` · composant `async` qui attend sa propre donnée.

**✅ Dettes soldées** : aucune.

**⚠️ Mes erreurs**
- **`….vercel.app` donné comme adresse** sans dire de le remplacer par le vrai domaine → pris au pied de la lettre. C'est le deuxième espace réservé lu littéralement (après `<URL du dépôt>`). **Correctif** : donner la vraie valeur quand on peut la trouver, sinon écrire explicitement « remplace … par … » et dire où la trouver.

**🗑️ Instructions à mettre à jour**
- §3 : ajouter la séance « plan de candidature » à la fin des chapitres Next.js, et la recommandation « un projet phare + projets existants » (à trancher dans cette séance).

**🔄 Cycle de reprise** : `SELECT` / `WHERE` rejoué 🟢 → N+5 · statique / dynamique → N+2 ≈ S172 · Suspense + placement du `await` → N+2 ≈ S172 · notions Next.js 01-05 → N+5 ≈ S171 · Provider → recroiser une fois.

**🔄 Rotation** : **entrent** — où placer le `await` (Suspense) · `loading.tsx` + groupe de routes · statique / dynamique (« même page pour tous ? ») · cookies vs `localStorage` · Server Component `async`. **Sort** — `useReducer` (décision de Frédéric). **Restent en priorité haute** — Provider (fabrique, ne lit pas) · `memo` (entretien, tenu à froid).

**⏭️ Prochaine étape — S171**
1. Ouverture : énergie → révision éclair (placement du `await` / Suspense · statique ou dynamique · une notion Next.js 01-05 ou ancienne).
2. Chapitre 10 : lecture, questions notées, reprise ensemble.
3. Supprimer le délai artificiel de 3 s quand il ne sert plus (commit à part).
4. Hors séance : installer `nextjs-dashboard` sur le PC fixe (clone + `pnpm install --frozen-lockfile` + `.env`) · ranger les codes de secours Vercel · ligne Arial de `globals.css` dans `nextjs-atelier`.
5. À la fin des chapitres Next.js : **séance plan de candidature**.

## Session 171 — Révision (Suspense, statique / dynamique, Provider) + chapitre 10 (recherche, pagination) + réorganisation de `nextjs-atelier`

**Durée** : ~3. Énergie bonne. Arrêt volontaire.

**🎹 Raccourci** : `Alt+F12` (Peek Definition) **utilisé une fois, jugé pratique** → à poursuivre.

**Délai artificiel de 3 s** (`fetchRevenue`) : pas supprimé, **décision de Frédéric** : attendre de voir si le cours le demande.

---

### Révision éclair (3 items, indépendants)

- **Prédire — Suspense** 🟢 : un seul `<Suspense>` attend **tous** ses enfants (cartes cachées jusqu'à 3 s) → deux `<Suspense>`, juste. Oubli mineur : le `<h1>` hors Suspense est visible dès 0 s.
- **Prédire — statique / dynamique** 🟢 : 3/3, avec le bon critère (seule `mon-compte` dépend de qui visite).
- **Déboguer — Provider qui lit son propre Context** 🟢 : diagnostic juste, et réponse juste (valeur tirée d'un state, d'une prop ou d'une constante), malgré une question mal posée de ma part (voir mes erreurs). **Recroisement fait.**

### Chapitre 10 — recherche et pagination (lu et recopié dans `nextjs-dashboard`)

- **Constat de Frédéric** : « je comprends en lisant, mais je me sens incapable de reproduire seul ». Beaucoup de nouveautés d'un coup → **compris, pas instinctif**. Décision : **4 exercices de pratique avant d'avancer**.
- Questions traitées :
  - Avantages des paramètres d'URL (favori, partage, F5, lecture côté serveur) 🟢 · Next.js = composants fonctions + hooks côté client (il croyait aux composants classes) 🟢.
  - `useParams` (chemin) vs `useSearchParams` (après le `?`) · `?` / `&` / `clé=valeur` 🟢 · `useRouter` + `replace` ≈ `useNavigate` + `replace: true` 🟢.
  - **`URLSearchParams`** : classe native du navigateur, `new` comme pour `Livre` / `Date` / `Map`, constructeur (texte, objet, copie), `set` / `get` / `delete` / `toString` 🟢 compris · prédiction `toString` juste 🟢.
  - **Pourquoi `new URLSearchParams(searchParams)` et pas `{ ...searchParams }`** : objet en lecture seule, le spread ne copie pas un objet de classe → **observé en console** (`{}` vs `page=1`) 🟢 compris, « maintenant faut s'en souvenir » → rotation.
  - « Sans recharger la page » (pas de F5) 🟢 · `key` sur `<Suspense>` (remonte → squelette) 🟢 · `useDebouncedCallback` (paquet `use-debounce`) vs débounce fait main 🟢.
  - **`props.searchParams`** : type en forme longue (`Promise<{ query?: string; page?: string }>`) 🟢 · « d'où vient-il ? » → **contrat du framework**, comme `e`, `prev`, `children` 🟢 · **deux portes d'entrée** (prop `searchParams` sur `page.tsx` seulement, transmise en props aux enfants / `useSearchParams` côté client) 🟡, deux explications nécessaires, la seconde en suivant une valeur · forme : **objet simple** côté serveur (`.query`, `undefined`) vs **objet de classe** côté client (`.get()`, `null`) 🟢.
  - `export default` : le nom est choisi par l'importateur (`Table` = `InvoicesTable`) 🟢, vu en théorie mais jamais sur un cas réel.
  - Deux `.map()` dans `table.tsx` = cartes sur mobile / `<table>` sur ordinateur, l'un caché par le CSS 🟢.

### `nextjs-atelier` — préparation des exercices et réorganisation

- **Règle rappelée par Frédéric** : un dossier d'exercice porte **le nom des notions travaillées** (comme `exercice-usereducer-usecontext`). `exercice-recherche`, que j'avais proposé, était trop vague.
- 4 dossiers créés, **un par étape** : `exercice-searchparams-serveur` · `exercice-usesearchparams-userouter` · `exercice-usedebouncedcallback` · `exercice-pagination-searchparams` (chacun avec un `page.tsx` minimal).
- **Réorganisé par Frédéric le soir même** (« ça me démangeait ») : `app/page.tsx` = **sommaire cliquable** · exercices dans un **groupe de routes `(exercices)/`** avec un `layout.tsx` (lien « Accueil » + `{children}`) **sans `page.tsx`** 🟢. Réemploi du chapitre 09, rappel des chapitres 01-05. Tout fonctionne.
- **Exercice 1** (squelette + un trou : ternaire + `.filter()`) : squelette donné, **pas commencé**.

---

**Niveaux** : Suspense (un ou plusieurs) 🟢 · statique / dynamique 🟢 · Provider fabrique / ne lit pas 🟢 · paramètres d'URL 🟢 compris · `URLSearchParams` 🟢 compris · copie d'un objet de classe 🟢 compris (observation) · `searchParams` serveur vs `useSearchParams` client 🟡 · `useRouter` / `replace` 🟢 compris · débounce 🟢 compris · `key` sur Suspense 🟢 · groupe de routes 🟢 (appliqué seul) · **chapitre 10 dans son ensemble : compris en lecture, non reproductible seul** 🟡.

**🆕 Notions ouvertes ce jour** : paramètres de recherche d'URL · `useSearchParams` · `URLSearchParams` (`new`, `set`, `get`, `delete`, `toString`) · `useRouter` + `replace` · `usePathname` en navigation · prop `searchParams` de `page.tsx` (promesse) · `useDebouncedCallback` (`use-debounce`) · `key` sur `<Suspense>` · pagination.

**✅ Dettes soldées** : aucune.

**⚠️ Mes erreurs**

**🗑️ Instructions à mettre à jour**
- §5 : organisation de `nextjs-atelier` = **sommaire sur l'accueil + groupe de routes `(exercices)/` avec un layout « Accueil »** · nommage des dossiers d'exercice d'après **les notions travaillées**, un dossier par étape.

**🔄 Cycle de reprise** : Suspense / placement du `await` 🟢 → N+5 · statique / dynamique 🟢 → N+5 · Provider ✅ recroisé · **notions du chapitre 10 → les 4 exercices en S172** · notions Next.js 01-05 (N+5 prévu S171, non joué) → S172 ou S173.

**🔄 Rotation** : **entrent** — un objet de classe se copie avec `new X(original)`, pas avec le spread · `searchParams` serveur (objet simple, `.query`) vs `useSearchParams` client (`.get()`) · `useParams` (chemin) vs `useSearchParams` (`?` / `&`) · `export default` = nom choisi par l'importateur. **Provider** : passe de priorité haute à **moyenne** (tenu). **Reste en entretien** — `memo`.

**⏭️ Prochaine étape — S172**
1. Ouverture : énergie → révision éclair courte.
2. **Les 4 exercices du chapitre 10, avant d'avancer** (décision de Frédéric) : 1. `searchParams` côté serveur (squelette déjà donné) · 2. `useSearchParams` + `URLSearchParams` + `useRouter` / `replace` · 3. `useDebouncedCallback` · 4. pagination. Mode guidé (squelette + un trou).
3. Ensuite seulement : chapitre 11.
4. Hors séance : commit de la réorganisation de `nextjs-atelier` · installer `nextjs-dashboard` sur le PC fixe (clone + `pnpm install --frozen-lockfile` + `.env`) · ranger les codes de secours Vercel · ligne Arial de `globals.css`.

## Session 172 — Révision + exercices 1 et 2 du chapitre 10 + Cache Components désactivé dans `nextjs-atelier`

**Durée** : ~2h15 (vendredi, en plusieurs fois entre 13h et 22h50). Énergie bonne annoncée, journée de travail chargée. Arrêt volontaire.

**🎹 Raccourci** : non abordé (`Alt+F12` toujours à poursuivre).

---

### Révision éclair (3 items, indépendants)

- **Déboguer — layout `"use client"` + `metadata`** 🔴 : bug non trouvé. Cause : `metadata` vu une seule fois en lecture (voir mes erreurs). Mini-cours donné : `metadata` → `<head>`, exige un Server Component → sortir la nav dans un composant client (même geste que `NavDashboard`). Remarques justes mais hors sujet (`.map()`, `cn()`).
- **Prédire — `Object.assign` / `structuredClone`** 🟢 : `vert vert bleu`, juste (coup d'œil MDN pour `Object.assign`).
- **Écrire — `useCallback` pour un enfant `memo`** 🟢 : `useCallback(() => setQuantite(0), [])`, juste du premier coup, `[]` justifié (setter stable).

### `nextjs-atelier` — organisation

- Page `brouillon` créée · styles de base des boutons dans `@layer base` (bon étage) · ligne Arial supprimée de `globals.css` ✅.

### Exercice 1 — `searchParams` côté serveur

- Trou mal placé (ternaire + `.filter()`, déjà connus ; la notion du chapitre était donnée) → fait tel quel. Frédéric : « exercice pas très utile ».
- **Cours par l'observation à sa demande** : `console.log` de `searchParams` selon l'URL (absent → `{}` / `undefined`, `?query=` → `''`, tout arrive en chaîne, `%20` décodé, ordre indifférent, clé répétée → tableau, de mémoire). Logs du serveur lisibles dans le terminal **et** dans la console du navigateur (marqués « Prefetch »).
- `Promise<{ query?: string }>` : lien causal inversé au départ (« c'est parce que la fonction est `async` ? ») → c'est Next.js qui fournit une promesse, d'où `async` / `await` · `Promise<T>` = générique · nom de la clé (`query`) **libre**, identique à trois endroits (`set`, type, lecture) 🟢 compris.

### Cache Components — bloqué, compris, désactivé

- Erreurs successives : `blocking-prerender-runtime` · `sync-dynamic-apis` (causée par mon `console.log` de la promesse) · `instant-shell-url-data`.
- `loading.tsx` proposé → fichier nommé **`laoding.tsx`** (ignoré sans erreur) · `<Suspense>` posé **dans le `return` de la page qui fait le `await`** 🟡 (règle « l'endroit du `await` décide de ce qui bloque » non déclenchée) · `loading.tsx` remonté dans `(exercice)/` (idée de Frédéric, juste).
- « Explique-moi le problème avant d'enlever quoi que ce soit » → image (monture sortie du stock d'avance / verres taillés sur ordonnance : Suspense = où commence l'attente) 🟢 compris.
- **Décision** : `cacheComponents: false` + `partialPrefetching: false` (le second exige le premier, erreur au démarrage) → l'atelier se comporte comme le cours. `ERR_CONNECTION_REFUSED` = serveur arrêté 🟢.
- `loading.tsx` « automatique » : croyait ne pas l'avoir vu (vu au chapitre 09) · `loading.tsx` / `error.tsx` = Suspense / ErrorBoundary posés par Next.js 🟢 compris.

### Fichiers réservés de Next.js (doc « File-system conventions » vérifiée)

- Liste donnée et triée (pratiqués / à venir dans le cours / rares) · nom mal orthographié = fichier ignoré sans erreur 🟢.
- **Codes HTTP** (200 / 404 / 500) : « je ne sais pas ce que représente une 404 » → expliqué 🟢 compris.

### Exercice 2 — `useSearchParams` + `URLSearchParams` + `useRouter` / `replace`

- `const params = new URLSearchParams(searchParams);` **juste de mémoire**, raison juste (objet de classe en lecture seule → copie modifiable). Vocabulaire : « objet prototype » → **instance** 🟡.
- 4 tests ✅ (filtre dans l'URL, F5, champ vidé, Retour qui saute les frappes grâce à `replace`).

---

**Niveaux** : `metadata` 🔴 (lecture seule, non pratiqué) · `"use client"` le plus bas possible 🟢 · copie superficielle / profonde 🟢 · `useCallback` + `memo` 🟢 · `searchParams` serveur 🟢 (observé) · `Promise<T>` + nom de clé libre 🟢 compris · placement du `<Suspense>` au-dessus du `await` 🟡 (rechute) · Cache Components 🟢 compris (concept) · fichiers réservés 🟢 · codes HTTP 🟢 compris · `new URLSearchParams(searchParams)` 🟢 · `useRouter` / `replace` 🟢.

**🆕 Notions ouvertes ce jour** : Cache Components (concept, désactivé) · `partialPrefetching` · conventions de fichiers Next.js (liste) · codes HTTP 200 / 404 / 500 · `Promise<T>` en type de prop.

**✅ Dettes soldées** : aucune.

**⚠️ Mes erreurs**
- **`metadata` mis au cœur d'un item de débogage** alors qu'il n'avait été vu qu'en lecture (§9, erreur n°1).
- **Trou de l'exercice 1 sur des notions connues**, la notion du chapitre donnée toute faite. Puis proposition de « réécrire » des lignes qu'il avait déjà sous les yeux. **Correctif** : le trou porte sur la notion nouvelle de l'exercice.
- **`console.log` de la promesse donné dans le cours** : il a provoqué une erreur supplémentaire.
- **`loading.tsx` présenté comme la solution** avant d'avoir identifié la cause (Cache Components). **Correctif** : vérifier la config du projet (`next.config.ts`) dès la première erreur inattendue d'un projet neuf.

**🗑️ Instructions à mettre à jour**
- §5 : `nextjs-atelier` → **Cache Components désactivé** (`cacheComponents: false`, `partialPrefetching: false`), pour se comporter comme le cours · un `loading.tsx` dans le groupe `(exercice)/`.

**🔄 Cycle de reprise** : `searchParams` côté serveur → page blanche sur d'autres données (`?traitement=`) en révision, N+2 ≈ S174 · `new URLSearchParams` + `replace` → N+2 ≈ S174 · `metadata` → recroiser après pratique · placement du `<Suspense>` → recroiser.

**🔄 Rotation** : **entrent** — `metadata` exige un Server Component · `<Suspense>` **au-dessus** du composant qui fait le `await` · `Promise<T>` (qui fournit la promesse, pourquoi `async`) · un fichier réservé mal orthographié est ignoré sans erreur · codes HTTP 200 / 404 / 500. **Restent** — copie d'un objet de classe (`new X(original)`) · `searchParams` serveur vs `useSearchParams` client · `memo` / `useCallback` (tenus, entretien).

**⏭️ Prochaine étape — S173**
1. Ouverture : énergie → révision éclair courte (dont `metadata` ou Suspense, sur un autre code).
2. **Exercice 3** (`useDebouncedCallback`) puis **exercice 4** (pagination), dans `nextjs-atelier`.
3. Ensuite : chapitre 11.

## Session 173 — Révision + exercices 3 (débounce) et 4 (pagination) du chapitre 10 : chapitre 10 terminé

**Durée** : ~1h30 (Samedi). Énergie bonne. Arrêt volontaire sur un bloc terminé.

**🎹 Raccourci** : non abordé.

---

### Révision éclair (3 items, indépendants)

- **Prédire + corriger — Suspense** 🟢 : 0 s rien, 3 s `<h1>` + graphique (fallback jamais affiché) · correction juste : déplacer le `await` dans le composant enfant.
- **Prédire — `metadata`** 🟡 : A et B justes (B : Client Component), C juste mais raison erronée (« export nommé ») → c'est le **fichier** qui compte : Next.js ne lit `metadata` que dans `page.tsx` / `layout.tsx`. `metadata` = **export nommé réservé**, à côté de l'`export default` (comme `GET` dans `route.ts`) 🟢 compris.
- **Déboguer — `useMemo` + `sort`** 🟢 : `sort` mute le tableau d'origine → `toSorted()`, juste.
- Remarque juste de Frédéric : `metadata` révisé sans jamais avoir eu de vrai cours → **sorti de la rotation jusqu'au chapitre du cours qui lui est consacré** (recommandation, non contestée).

### Exercice 3 — `useDebouncedCallback`

- `pnpm add use-debounce` dans `nextjs-atelier` ✅ (`use-debounce 10.1.1`). Avertissement `peer dependency … eslint` : antérieur, ignoré (`pnpm peers check` pour le détail). Mise à jour de pnpm proposée par le terminal avec `Invoke-WebRequest | Invoke-Expression` → **refusée** (règle maintenue : méthode de la doc, hors séance, deux PC le même jour).
- Auto-import absent en tapant `import useDeb…` → geste : écrire le nom **là où on l'utilise** puis `Tab` · ou `import { } from "…"` puis `Ctrl+Espace` · sinon **TypeScript: Restart TS Server**.
- **Fait seul et juste** : `const gererSaisie = useDebouncedCallback((terme: string) => { … }, 300)` 🟢. Validé (« tout bon »).
- **Décision de Frédéric** : exercices 2 et 3 réunis dans un même dossier, renommé d'après les notions ; dossier `exercice-usedebouncedcallback` supprimé. Remarque laissée à son choix : fichier `useDebouncedCallback.tsx` (nom de hook) → `Recherche.tsx` serait plus clair.

### Exercice 4 — pagination

- Question : déstructurer `{ searchParams }` au lieu de `props` → fonctionne, mais **conflit de noms** avec `const searchParams = await …` → renommer le résultat (`parametres`) ou garder `props.` · `interface PageProps` possible 🟢 compris.
- Rappel `searchParams` (prop) : première explication pas assez synthétique → **tableau prop serveur / hook client** (où · comment l'obtenir · forme · lecture de `page`) 🟢 compris. Piège signalé : la clé `page` de l'URL ≠ le fichier `page.tsx`.
- **`creerUrlPage` écrit sans regarder le cours** : copie `new URLSearchParams(searchParams)` + `String(numero)` justes ✅ · erreurs : résultat de `set` rangé dans une `const` (**`set` modifie sur place et renvoie `undefined`**) + `?page=` écrit à la main (le `query` aurait été perdu) → corrigé seul après deux questions 🟢 (`${pathname}?${params.toString()}`).
- Paramètre parasite `2=` observé : trace d'un essai dans l'URL, conservée par la copie → illustration de ce que fait la copie.
- 3 tests ✅ (Précédente / Suivante grisées, `query` conservé).

### Vocabulaire

- **Legacy** (code hérité) expliqué : composants classes, `var`, Pages Router · le junior en maintient souvent → savoir lire l'ancien code est une compétence.

---

**Niveaux** : Suspense / placement du `await` 🟢 (rechute levée) · `metadata` 🟡 (sorti de rotation) · `toSorted` 🟢 · `useDebouncedCallback` 🟢 · déstructuration des props d'une page 🟢 · prop `searchParams` vs `useSearchParams` 🟢 compris (tableau) · `URLSearchParams` : copie 🟢 / `set` sur place 🟡 → 🟢 / `toString()` 🟢 · pagination (`Number(x) || 1`, `slice`) 🟢 lecture · **chapitre 10 : les 4 exercices faits** (ligne clé de la pagination écrite sans le cours).

**🆕 Notions ouvertes ce jour** : `use-debounce` en pratique · pagination par l'URL · `Number(x) || 1` (valeur par défaut d'un paramètre) · `set` modifie sur place · Restart TS Server · legacy (vocabulaire).

**✅ Dettes soldées** : aucune. **Chapitre 10 terminé** (lecture + 4 exercices).

**⚠️ Mes erreurs**
- **`metadata` reprogrammé en révision** alors que j'avais noté la veille qu'il n'avait jamais eu de vrai cours. **Correctif** : une notion sans cours ne va pas en rotation.
- **Rappel du trajet de `searchParams` trop long**, refait en tableau à sa demande. Rappel : une comparaison de deux outils = tableau de 4 lignes, d'emblée.

**🗑️ Instructions à mettre à jour**
- §5 (`nextjs-atelier`) : un dossier d'exercice peut réunir plusieurs étapes d'une même notion (exercices 2 et 3 du chapitre 10 réunis), nommé d'après toutes les notions.

**🔄 Cycle de reprise** : `searchParams` côté serveur → page blanche sur d'autres données (`?traitement=`), N+2 ≈ S174 · `new URLSearchParams` + `set` + `toString()` → N+2 ≈ S175 · Suspense au-dessus du `await` → N+5.

**🔄 Rotation** : **entrent** — `set` modifie sur place et renvoie `undefined` · `toString()` garde tous les paramètres (vs `?page=` écrit à la main) · déstructuration des props d'une page + conflit de noms · prop `searchParams` (objet, `.page`, `undefined`) vs `useSearchParams` (`.get()`, `null`). **Sort** — `metadata` (jusqu'au chapitre du cours). **Restent** — copie d'un objet de classe · `memo` / `useCallback` (entretien).

**⏭️ Prochaine étape — S174**
1. Ouverture : énergie → révision éclair (page blanche `searchParams` sur d'autres données · un hook avancé · une notion ancienne).
2. **Chapitre 11** : lecture, questions notées, reprise ensemble, puis application dans `nextjs-dashboard`.
3. Hors séance : mise à jour de pnpm sur les deux PC (méthode de la doc « Updating pnpm », à vérifier) · commit de `nextjs-atelier` (exercices + `next.config.ts`).

## Session 174 — Révision + bug `.env` (PC fixe) + chapitre 11 (mutations) + révision de la roadmap + exercices 1 et 2

**Durée** : ~5h20 (dimanche, 10h20-17h05 avec pause repas, dont ~20 min de refonte de la roadmap). Énergie bonne. Arrêt volontaire.

**🎹 Raccourci** : non abordé (`Alt+F12` toujours à poursuivre).

---

### Révision éclair (3 items, indépendants)

- **Écrire — `searchParams` côté serveur (`?traitement=`)** 🟢 : juste après reformulation de la consigne (voir mes erreurs). Ternaire + `.filter()` + `?.` cohérent avec la prop optionnelle. Retouche : `<li>` dans une `<div>` → `<ul>`.
- **Prédire — `memo` + `useMemo`** 🟢 : a. rien · b. `Etiquette Ultra`, raisons justes.
- **Prédire — `var` / `let` + `setTimeout`** 🟢 : valeurs justes (ordre : les trois `var 3` avant `let 0 1 2`). **4ᵉ fois la même question → sort définitivement de la rotation (demande de Frédéric).**

### Bug — PC fixe : `.env` absent

- `nextjs-dashboard` lancé sur le PC fixe → `AggregateError` dans `fetchCustomers` (« Failed to fetch all customers »). Cause : `.env` non transporté par Git → `POSTGRES_URL` à `undefined`.
- Corrigé seul en recréant `.env` à partir des variables de Vercel (Storage → Neon) ✅. **`nextjs-dashboard` installé et fonctionnel sur le PC fixe.**
- Demande de Frédéric : comprendre, pas exécuter. Expliqué : `.env` → lu au démarrage de `pnpm dev` → `process.env` → `postgres(...)` 🟢 compris · secrets en entreprise (source officielle : hébergeur, gestionnaire de secrets, base de dev) 🟢 · **méthode de diagnostic seul** : où ça casse → de quoi la ligne a besoin → ce qui a changé → vérifier par `console.log` → chercher le message exact 🟢 compris (« si l'IA ne fonctionnait plus »). Première erreur dans le temps = cause, les suivantes = conséquences ; pas de sens de lecture fixe.
- Erreur `baseUrl` dans `tsconfig.json` sur le fixe (« Use Workspace Version ») : **non confirmée**.

### Chapitre 11 — mutations (lu, recopié dans `nextjs-dashboard`)

- 🔴 **Ressenti** : « je ne comprends quasiment rien », « quel enfer ». Cause identifiée : six nouveautés d'un coup, **toutes back-end** (action serveur, `action` du formulaire, Zod, `INSERT`, cache, `redirect`), sans socle HTTP / SQL. Puis sentiment de « ne pas être à sa place » face à « un métier d'ingénieurs » → discussion → **révision de la roadmap** (document séparé).
- Questions traitées :
  - `console.log` d'une action serveur → **terminal** 🟢 · action serveur (image du tube comptoir → atelier) 🟡 compris · `'use server'` = directive **React**, mise en œuvre par un framework (rien dans un projet Vite) 🟢 · `<form action={fn}>` (attribut HTML natif étendu par React 19, `FormData` automatique, `name` des champs) 🟢 compris.
  - Index de `.map()` (séparateur du fil d'Ariane, de mémoire) 🟢 lecture · `Breadcrumbs` = fil d'Ariane, tableau + `.map()` + `active` 🟢.
  - Zod (vérifie à l'exécution les données qui entrent ; TS vérifie le code) 🟢 compris, **lecture seule** · `new Date().toISOString().split('T')[0]` 🟡 → rotation.
  - `postgres()` / `sql` (une connexion, `await`, tableau d'objets) 🟡 · `INSERT INTO … VALUES` **par position** 🟢 (trouvé seul) · forme longue `invoices.push({…})` + chemin d'une valeur (`"120"` → 120 → 12000 → base) 🟢 · tagged template avec variables = valeurs envoyées à part (injection SQL) 🟡 compris.
  - `revalidatePath` (copie périmée jetée) 🟡 compris · `redirect` (pas un hook, côté serveur, arrête la fonction) 🟢.
  - `[id]` ↔ `:id` de React Router 🟢 · `edit` = nom libre 🟢 · `id` généré par la base (`DEFAULT`, de mémoire) 🟢 · `bind(null, invoice.id)` (forme longue en flèche) 🟡 lecture · `EditInvoiceForm` = nouvelle page via `<Link>` + `[id]` 🟢 · `'use client'` sans hook : **non vérifié dans le fichier**.
- Rappel GET / POST donné (demande de Frédéric : « ça date »).

### Exercices du chapitre 11 (`nextjs-atelier`)

- **Exercice 1 — action serveur + `FormData`** 🟢 : prédiction juste (terminal, `'use server'` fixe le lieu d'exécution même importée). Étape 2 : `Number(prix)` **trouvé seul**. Piège signalé : champ vide → `Number("")` = `0` (→ Zod plus tard). Tests 1-3 : non confirmés explicitement.
- **Exercice 2 — segment dynamique `[id]` + `params`** 🟡 → 🟢 : prédiction juste (clé = nom entre crochets). Deux erreurs : `props` typé comme une promesse (au lieu de `props.params`), puis `searchParams` au lieu de `params`. Débloqué en partant de son code du matin (même forme, un mot changé). « Ça ressemble à `searchParams` mais ce n'est pas pareil. »
- **Exercice 3 (`bind`)** : à faire.

---

**Niveaux** : `searchParams` serveur 🟢 · `memo` + `useMemo` 🟢 · `.env` / `process.env` 🟢 compris · méthode de diagnostic 🟢 compris · action serveur 🟡 · `<form action>` 🟢 compris · `'use server'` 🟢 · `INSERT … VALUES` 🟢 lecture · tagged template / injection 🟡 · `revalidatePath` 🟡 · `redirect` 🟢 · `bind` 🟡 lecture · `params` vs `searchParams` 🟡 (écrit avec deux indices) · Zod 🔵 lecture · dates natives 🟡 · **chapitre 11 : compris en lecture avec aide, non reproductible seul** 🔴.

**🆕 Notions ouvertes ce jour** : actions serveur · `'use server'` · `<form action={fn}>` · `INSERT INTO … VALUES` · `revalidatePath` · `redirect` · segment dynamique `[id]` + prop `params` · `bind` sur une action serveur · Zod (de nom) · `DEFAULT` en SQL · gestion des secrets en entreprise.

**✅ Dettes soldées** : installation de `nextjs-dashboard` sur le PC fixe. **Chapitre 11 terminé** (lecture + 2 exercices sur 3).

**⚠️ Mes erreurs**
- **Consigne de l'item 1 encore floue** (« nouvelle page » au lieu du fichier existant, pas d'étapes). Reformulée en étapes numérotées → débloqué. Correctif connu : livrable = fichier précis · étapes · tests.
- **Question `var` / `let` reposée une 4ᵉ fois à l'identique** : viole la règle « jamais la même question ». Correctif : vérifier dans les archives qu'un item n'a pas déjà été posé sous cette forme.
- **Prérequis back-end non anticipés** avant les chapitres 06-11 : le manque de socle HTTP / SQL aurait dû être signalé plus tôt.

**📌 Décisions de Frédéric** : roadmap révisée (document « Révision de la roadmap — S174 ») · révision des chapitres 1 à 11 mardi avant les fondations back-end.

**🔄 Cycle de reprise** : notions des chapitres 01-11 → **mardi** (révision dédiée) · `params` vs `searchParams` → recroiser · action serveur → exercice 3 puis N+2 · Suspense / statique-dynamique → N+5.

**🔄 Rotation** : **entrent** — dates (chaîne `toISOString().split('T')[0]` à décomposer, mois à 0, `getDate` / `getDay`, UTC, `parseISO` + `format`) · GET / POST + `fetch` POST à écrire · `params` (segment) vs `searchParams` (`?`) · action serveur (`'use server'`, où s'exécute le code) · `Number("")` = `0`. **Sort définitivement** — `var` / `let` + boucle. **Restent** — Provider (moyenne) · `memo` / `useCallback` (entretien).

**🗑️ Instructions à mettre à jour** : voir le document « Révision de la roadmap — S174 » (§3, §4, §5) · §2 / §10 : sur chaque machine, `.env` à créer à la main depuis Vercel (Git ne le transporte pas).

**🧭 Ordre de la Phase 2 révisé (S174)** : prime sur l'en-tête et sur le §4 des instructions. Ordre complet et raisons : `revision-roadmap-S174.md`.
**⏭️ Prochaine étape — mardi (peut-être 1h, le midi)**
1. Révision des notions des chapitres 01 à 11 (exercices courts, priorité : `params` / `searchParams`, action serveur, Server / Client Component, Suspense).
2. Exercice 3 (`bind`) si le temps le permet.
3. Ensuite : **bloc fondations back-end** (HTTP, puis SQL), nouvelle conversation.
4. Hors séance : « Use Workspace Version » de TypeScript sur le PC fixe · mise à jour de pnpm (méthode de la doc).

## Session 175 — Révision des chapitres 01-11 + exercice 3 (`bind`) + exercice 4 (`bind` + `redirect`) : chapitre 11 terminé

**Durée** : ~1h15 (mardi, 13h05-13h55 puis 18h30-19h). Énergie bonne. Arrêt volontaire, bloc terminé.

**🎹 Raccourci** : non abordé (`Alt+F12` toujours à poursuivre).

---

### Révision des chapitres 01-11 (3 items, indépendants)

- **Prédire — `params` vs `searchParams`** 🟢 / 🟡 : a, b, c justes (dont la 404 sans `page.tsx`). d (dossier `[ref]` renommé en `[id]`) : cause juste (la clé vient du nom du dossier), mais il croyait que ça « casse » → en réalité **aucune erreur** : le type est une promesse faite à TS, non comparée au dossier ; `params.ref` = `undefined` → affichage vide, bug silencieux.
- **Déboguer — action serveur + `FormData`** 🟢 / 🟡 : log dans le terminal, raison juste. Bug localisé (champ sans `name`), mais `name="number"` proposé → le `name` doit être **la clé lue par `formData.get('prix')`** (`type` ≠ `name`).
- **Server ou Client Component (4 composants)** 🟢 / 🟡 : A (`await sql`), B (`<Link>`), D (`useSearchParams`) justes. C faux : `onClick` (événement) laissé en Server Component → règle **hook OU événement → `'use client'`**.

### Cours `bind` (demande de Frédéric : « cette nouvelle façon me perturbe »)

- Un seul outil, **deux cases** : 1ʳᵉ = `this` (classes), suivantes = arguments figés (application partielle, `null` pour `this`). Formes longues en flèche données. 🟢 compris.
- **Source vérifiée** (doc Next.js, guide Forms) : `bind` = méthode documentée pour passer un argument hors formulaire ; alternative `<input type="hidden">` (valeur dans le HTML, non encodée). Flèche impossible dans un Server Component : **de mémoire, non vérifié**.

### Exercice 3 — `bind` + action serveur 🟢

- `archiverMonture.bind(null, params.id)` juste du premier coup. Tests ✅. Commentaire d'usage ajouté en tête de fichier (adresse à taper).

### Exercice 4 — `bind` + `redirect` (fusionné dans le même dossier, décision de Frédéric) 🟢

- Dossier `exercice-bind-redirect-action-serveur/[id]/` (`page.tsx`, `action.tsx`, `confirmation/page.tsx`).
- Import + `redirect` justes du premier coup. **Initiative non demandée** : cas du motif vide géré (`${motif && …}` + `?? "pas de motif"`), raisonnement juste ; fragilité signalée (`null` écrit en texte dans un template literal). Tests ✅ (avec / sans motif).
- Question « le bouton n'est pas branché ? » → `<button>` = `submit` par défaut, c'est le `<form>` qui appelle l'`action` 🟢.

---

**Niveaux** : `params` / `searchParams` 🟢 (bug silencieux du nom de dossier 🟡) · `name` ↔ `formData.get` 🟡 · Server / Client : événement → client 🟡 · `bind` (deux cases) 🟢 compris · `bind` sur action serveur 🟢 · `redirect` 🟢 · `&&` / `??` sur chaîne vide 🟢.

**🆕 Notions ouvertes ce jour** : `redirect` en pratique · application partielle avec `bind` · page de confirmation qui lit `params` + `searchParams`.

**✅ Dettes soldées** : **chapitre 11 terminé** (lecture + 4 exercices) · **révision des chapitres 01-11 faite**.

**⚠️ Mes erreurs**


**🗑️ Instructions à mettre à jour**
- §9 (consignes claires) : ajouter le format multi-fichiers ci-dessus.

**🔄 Cycle de reprise** : `bind` sur action serveur → N+2 · `redirect` → N+2 · événement → `'use client'` → recroiser · `name` = clé de `formData.get` → recroiser.

**🔄 Rotation** : **entrent** — un `onClick` suffit à exiger `'use client'` · `name` du champ = clé lue dans le `FormData` · nom de dossier `[x]` ≠ clé typée → `undefined` silencieux · `bind` : `this` (classes) vs argument figé (`null`, application partielle). **Restent** — dates (`toISOString().split('T')[0]`, mois à 0) · GET / POST · `Number("")` = `0` · Provider (moyenne) · `memo` / `useCallback` (entretien).

**⏭️ Prochaine étape — S176 (nouvelle conversation)**
1. Ouverture : énergie → révision éclair courte (une notion ancienne + un item de la rotation ci-dessus).
2. **Bloc fondations back-end : HTTP** (client / serveur, requête / réponse, méthodes, codes de statut, en-têtes, cookies), puis SQL de base sur Neon (`revision-roadmap-S174.md`).
3. Hors séance : commit de `nextjs-atelier` · « Use Workspace Version » de TypeScript sur le PC fixe · mise à jour de pnpm (méthode de la doc).

## Session 176 — Révision (dates, `reduce`) + bloc fondations back-end : HTTP parties 1 à 4 (requête / réponse, méthodes, codes, en-têtes, cookies)

**Durée** : ~2h, en trois fois (mercredi). Énergie bonne au départ, fatigue en fin de soirée. Arrêt volontaire.

**🎹 Raccourci** : non abordé (`Alt+F12` toujours à poursuivre).

---

### Révision éclair (2 items, indépendants)

- **Prédire — dates** 🔴 / 🟡 : `toISOString()` sans le `.000` · `split("T")` imaginé comme un mélange d'objet et de tableaux (→ **toujours un tableau de chaînes**) · `[0]` juste · `getMonth()` inconnu (→ `11`, nombre, mois indexés à 0). **Demande de Frédéric : recroiser les dates plus tard, sur d'autres exercices** (« encore trop vague »).
- **Écrire — `reduce` (somme)** 🟢 : juste. Détail : `acc += a.prix` → `acc + a.prix` suffit (c'est la valeur renvoyée qui compte). **`reduce` sort de la rotation (décision de Frédéric)**, sauf forme plus complexe jamais vue.

### Source HTTP

MDN « Un aperçu de HTTP » (FR, traduction communautaire, **source vérifiée**) : à lire **après** le cours, car elle mêle vite des notions avancées. Page Grafikart dédiée : non trouvée.

### HTTP partie 1 — client / serveur, requête / réponse 🟢 (par l'observation)

- Image du bon de commande au labo : client (navigateur, `fetch`) / serveur · requête = méthode + adresse + en-têtes · réponse = code + en-têtes + corps · **une requête → une réponse**, le client commence toujours. Lien fait avec `fetch` / `res.status` / `route.ts`.
- **Observation Network** : prédit « 2 requêtes comme le StrictMode » → **23** (une requête par ressource : document, `.js`, polices, `.css`, favicon, `hmr` en dev) · StrictMode = rendus React, pas le réseau 🟢.
- Onglet Réponse = HTML produit par les Server Components (pas le `.tsx`) 🟢 · adresse inconnue : prédit « une requête, 0 réponse » → **404 + corps** (page d'erreur Next.js), observé 🟢 · pas de réponse = pas de serveur (`ERR_CONNECTION_REFUSED`) 🟢.

### HTTP partie 2 — méthodes et codes de statut 🟢

- GET / POST / PUT / PATCH / DELETE ↔ CRUD ↔ SQL · données de GET dans l'adresse (`?`), de POST dans le corps · répéter un POST = recréer · un `<form>` ne connaît que GET / POST, une action serveur = toujours POST.
- Familles 2xx / 3xx / 4xx / 5xx · réflexe : 4xx → la demande, 5xx → le serveur.
- **Exercice : 7/7**, dont **PATCH** choisi à raison (modification partielle).
- **Observation d'un POST** (exercice `bind` + `redirect`) : méthode prédite juste · motif prédit « dans l'adresse » 🔴 → **dans le corps**. Confusion causée par mon exercice : le `redirect` recopie le motif dans la 2ᵉ adresse (voir mes erreurs). Débloqué par l'image **adresse = écrit sur l'enveloppe / corps = la feuille dedans** + tableau enveloppe 1 (POST) / enveloppe 2 (après `redirect`) 🟡 « complexe mais compris ». Onglet Charge utile : vérification non confirmée.
- 🟢 Confusion levée : `.get()` (méthode d'objet JS, lecture en mémoire) ≠ **GET** (requête HTTP) ; seul point commun : `export async function GET()` dans `route.ts`.
- Vu au passage : POST d'action serveur en **200** + type `fetch` (redirection gérée par Next.js côté navigateur, **de mémoire, non vérifié**) · **304** = « pas modifié, garde ta copie » (cache).

### HTTP partie 3 — en-têtes 🟡

- `Content-Type`, `Accept`, `Authorization`, `Cache-Control` (`no-store` repéré dans sa capture), `Location`. Lien avec le `fetch` POST de son portfolio (`headers: { Accept: "application/json" }`).
- **Exercice 4/4 juste, mais « je recopie ce que je viens de lire, je n'ai pas le contexte de l'usage »**.
- Questions traitées : plusieurs en-têtes = **une seule** requête · la plupart sont **automatiques** (on n'en écrit que 3-4 soi-même, le reste se lit dans Network) · `Location` accompagne un 3xx · cache HTTP (copies de réponses, automatique) ≠ `localStorage` (ton code) 🟢 compris.

### HTTP partie 4 — cookies 🔴 (fatigue, théorie sans code)

- HTTP sans mémoire → `Set-Cookie` / `Cookie` renvoyé automatiquement · cookie (voyage vers le serveur) vs `localStorage` (jamais) · `HttpOnly`, `Secure`, `SameSite`, `Max-Age`.
- Exercice : 1 🟢 (idée) · 2 🟢 (`HttpOnly`) · 3 ❌ (`localStorage` ne part jamais au serveur → invisible pour un Server Component).
- **« Je ne comprends pas grand-chose ; si ce n'est pas du code, je ne vois pas où paramétrer tout ça. J'ai loupé des chapitres ? »** → non, rien de loupé : c'est le format (théorie sans code, en fin de soirée) qui coince. Cache (copies pour aller vite) vs cookie (étiquette pour être reconnu) redonné en deux lignes. Réponse sur le « où » : dans le code serveur (action, `route.ts`) ou par la bibliothèque d'authentification.

### Hors séance (15/12 au soir) — marché local

- Offres autour de Tours : surtout des ESN, en **Java / Angular / C#** ; du React / Node existe, rarement en junior. Annonces trouvées souvent périmées (2025).
- Avis donné : **pas de changement de cap** (le SaaS d'abord) · Angular = l'ajout le moins coûteux (TS, composants, classes déjà acquis), Java = plusieurs mois (estimations de Claude). À trancher dans la **séance plan de candidature** · idée : alertes France Travail / Welcome to the Jungle / LinkedIn pour observer le marché jusqu'en avril.

---

**Niveaux** : dates 🔴 (à recroiser) · `reduce` 🟢 (sorti de rotation) · client / serveur, requête / réponse 🟢 · une requête par ressource 🟢 · 404 = une réponse 🟢 · méthodes + CRUD 🟢 · familles de codes 🟢 · adresse vs corps 🟡 · `.get()` JS vs GET HTTP 🟢 · en-têtes 🟡 (connus, usage pas encore concret) · cache vs `localStorage` 🟢 · cookies 🔴 (vus, non compris : à rendre concret par le code).

**🆕 Notions ouvertes ce jour** : HTTP (client / serveur, requête / réponse) · onglet Network (méthode, état, en-têtes, réponse, charge utile, conserver le journal) · méthodes HTTP + CRUD · familles de codes de statut · 304 · en-têtes (`Content-Type`, `Accept`, `Authorization`, `Cache-Control`, `Location`) · cookies (`Set-Cookie` / `Cookie`, `HttpOnly`, `Secure`, `SameSite`, `Max-Age`).

**✅ Dettes soldées** : aucune.

**📌 Décisions de Frédéric**
- Bloc HTTP au niveau **approfondi, « bon junior », pas le strict minimum** + à la fin du bloc, une **fiche de définitions courtes des notions laissées de côté** (TCP/IP, HTTP/2 et 3, proxies, négociation de contenu, HTTPS, CORS…).
- **S177 : pas de révision éclair** (sauf N+2 / N+5) ; à la place, **résumé détaillé + tableau** de ce qui a été vu en S176.

**⚠️ Mes erreurs**
- **Deux heures de théorie HTTP presque sans code** : l'observation a marché (Network, 404), les cookies sont passés à côté en fin de soirée. **Correctif** : chaque notion HTTP alterne avec une observation dans F12 ou quelques lignes de code. Cookies → séance pratique.
- **Observation du POST faite sur un exercice dont le `redirect` recopie le motif dans l'adresse** : la barre d'adresse contredisait la leçon « POST = corps ». **Correctif** : observer sur un cas sans élément parasite, ou prévenir de la 2ᵉ requête avant l'observation.

**🔄 Cycle de reprise** : `bind` + `redirect` (S175) → **N+2 = S177** · HTTP partie 1-2 → N+2 ≈ S178 · cookies → rejouer par le code en S177 · dates → recroiser sur d'autres exercices (demande de Frédéric).

**🔄 Rotation** : **entrent** — adresse vs corps (GET / POST) · familles de codes (4xx = la demande / 5xx = le serveur) · `.get()` JS vs GET HTTP · cache HTTP vs `localStorage` · dates (plusieurs formes, demande explicite). **Sort** — `reduce` (décision de Frédéric). **Restent** — `onClick` → `'use client'` · `name` = clé du `FormData` · Provider (moyenne) · `memo` / `useCallback` (entretien).

**⏭️ Prochaine étape — S177**
1. Ouverture : énergie → **N+2 `bind` + `redirect`** (un item court, autre code) → **résumé détaillé + tableau de la S176** (à la place de la révision éclair).
2. **Cookies par le code** : une action serveur qui pose un cookie (API `cookies()` de Next.js **à vérifier dans la doc avant de la donner**) → F12 **Application → Cookies** (attributs visibles) → une page qui le lit.
3. Puis un `route.ts` en GET + POST avec les bons codes de statut, appelé par `fetch`, observé dans Network.
4. Fin du bloc HTTP : fiche des notions laissées de côté → bloc SQL.
5. Hors séance : commit de `nextjs-atelier` · « Use Workspace Version » sur le PC fixe · mise à jour de pnpm (méthode de la doc).

## Session 177 — Résumé S176 + N+2 `bind` / `redirect` + premier `route.ts` + refonte de la roadmap et des instructions

**Durée** : ~2h (jeudi) + ~1h30 (soir) d'organisation (roadmap, instructions). Énergie bonne. Arrêt volontaire.

**🎹 Raccourci** : **`Alt+F12` (Peek Definition) validé et adopté.** Prochain raccourci : sur un besoin réel exprimé en séance.

> 🧭 **Feuille de route en vigueur (S177, 17/12/2026)** : `feuille-de-route-phase2-unique-S177.md` est le **document unique qui fait foi** pour l'ordre et le contenu de la Phase 2. Il remplace `revision-roadmap-S174.md` et `rodmap_apprentissage_backend_vers_nextjsV2.md` (supprimés), et prime sur les §3-§4 des instructions jusqu'à leur prochaine refonte. Décisions clés : bloc back-end avant la suite du cours Next.js (HTTP → Express → SQL à la main → Prisma → Zod + authentification) · Express adopté comme « forme longue » d'un serveur · **la qualité de la formation passe avant la date d'avril 2027**.

---

### Ouverture (à la place de la révision éclair, demande de Frédéric)

- **Résumé détaillé + tableaux de la S176** donnés (enveloppe, règles, méthodes, codes, en-têtes, cache / cookie / `localStorage`).
- **N+2 `bind` + `redirect`** : correction juste (`annulerRdv.bind(null, params.id)`), mais raison erronée (« Next.js remplit le `null` ») → `null` occupe la case `this`. **Ressenti : « `bind` toujours pas compris »** → à pratiquer sur du code réel (modification d'un élément par `id`), pas par une nouvelle explication.
- Questions traitées : **pourquoi une action serveur passe toujours en POST** (modifie, arguments dans le corps, en-tête identifiant l'action — de mémoire) 🟡 · **sens de circulation des en-têtes** (`Location` = en-tête de réponse ; un clic sur `<Link>` envoie un GET, le serveur peut répondre 3xx + `Location`) 🟡, « pas clair mais ça viendra peut-être ».

### Premier `route.ts` (`nextjs-atelier`, `app/api/exercice-route-handler-get/route.ts`)

- Questions de placement 🟢 : un dossier = une adresse = un seul répondant (`page.tsx` **ou** `route.ts`) · `api/` = convention, pas obligation (le cours utilise `app/query/`) · dans l'atelier, nom de dossier d'après la notion · `GET` = **nom réservé**, le paramètre `request` est libre.
- 🔴 **`new URL(request.url).searchParams.get("marque")`** : « rien compris, `.url`, `.search` jamais vus ». J'ai d'abord retiré la notion de l'exercice → **refusé par Frédéric** (« le but est que je comprenne, pas de changer l'exercice »). Débloqué par la **forme longue** : `request.url` (texte) → `split("?")[1]` → `new URLSearchParams(texte)` → `.get()`, puis `new URL()` qui fait le découpage 🟡.
- Confusion **`params` / `searchParams`** relancée par mon nom de variable (`params` dans la forme longue) → schéma de l'adresse (origine / chemin / après le `?`) + phrase « **`params` = quelle fiche, `searchParams` = quelles options** » 🟡.
- **`Response`** (classe native, majuscule) : forme longue `new Response(JSON.stringify(…), { status, headers })` → `Response.json(…)` · `res.json()` (client, lit) vs `Response.json()` (serveur, fabrique) 🟡.
- Exercice : `!resultat` → tableau vide truthy → `resultat.length === 0` 🟢 (corrigé seul). **`status: "404"` placé dans le corps** (champ JSON, code HTTP resté 200) → doit être le **2ᵉ argument `{ status: 404 }`** : correction **non faite**. Exercice mis de côté, il reviendra avec la grille Express → Next.js (étape 5).
- Constat de Frédéric : « tu n'as pas oublié de m'enseigner quelque chose ? » → **oui** : les objets **`Request` / `Response`** (un serveur = une fonction qui reçoit une `Request` et renvoie une `Response`) n'avaient jamais été enseignés.

### Organisation (après-midi)

- **Roadmap classique front → back** donnée (HTTP → écrire un serveur → base de données → validation → authentification → raccourcis Next.js → production) : le cours Next.js sautait de l'étape HTTP à l'étape « raccourcis ».
- Feuille de route externe (V1, puis V2) revue : **Express adopté** (je reviens sur l'écart de S174), SQL à la main avant Prisma, durées réalistes, méthode par étape.
- **`feuille-de-route-phase2-unique-S177.md`** créé : fusion de la S174, de la V2 et de la discussion (cap et décisions, ordre de la Phase 2, bloc back-end avec critère de validation par étape, grille Express → Next.js, calendrier indicatif, sources vérifiées / à vérifier).
- **📌 Décision de Frédéric sur le calendrier** : « je préfère être bien formé et ne pas bâcler mon apprentissage ; je ne serai que plus recrutable si je suis bien préparé ». Le 20 avril 2027 reste un souhait, plus une contrainte.

---

**Niveaux** : `bind` 🟢 écrit / 🔴 compris · action serveur = POST 🟡 · sens des en-têtes (`Location`) 🟡 · `route.ts` + `GET` réservé 🟡 · `request.url` + `new URL` + `URLSearchParams` 🟡 (forme longue) · `params` vs `searchParams` 🟡 (rechute) · `Response.json` + 2ᵉ argument `{ status }` 🔴 · tableau vide truthy 🟢.

**🆕 Notions ouvertes ce jour** : `route.ts` en pratique · objets `Request` / `Response` · `new URL()` · `Response.json(corps, { status })` · convention `app/api/`.

**✅ Dettes soldées** : aucune.

**⚠️ Mes erreurs**
- Suite à plusieurs erreurs (exercices sur des notions non enseignées, notion retirée au lieu d'être expliquée, explications confuses), **les instructions §1, §6 et §9 ont été refondues** par Frédéric (cinq vérifications avant chaque cours ou exercice, calibrage par le niveau sur la notion, annonce du mode, conversations trop longues).

**🔄 Cycle de reprise** : `bind` → recroiser **en code réel** (modification par `id`), pas en théorie · `params` vs `searchParams` → recroiser · HTTP parties 1-2 → N+2 ≈ S178 · `Request` / `Response` → reprises naturellement avec Express (`req` / `res`).

**🔄 Rotation** : **entrent** — `Response.json(corps, { status })` (le code dans le 2ᵉ argument, jamais dans le corps) · `params` = quelle fiche / `searchParams` = quelles options. **Restent** — adresse vs corps · familles de codes · `.get()` JS vs GET HTTP · cache vs `localStorage` · dates · `onClick` → `'use client'` · `name` = clé du `FormData`.

**⏭️ Prochaine étape — S178 (nouvelle conversation)**
1. Ouverture : énergie → révision éclair (un N+2 HTTP sur un autre code, une notion ancienne).
2. **Étape 1, reste** : cookies observés dans F12 (onglet Application) + fiche des notions HTTP laissées de côté.
3. **Étape 2 — Express** : où s'exécute ce code → Node.js → premier serveur à une seule route GET, observé dans le navigateur et Thunder Client (version d'Express et procédure **vérifiées dans la doc avant installation**).
4. Hors séance : commit de `nextjs-atelier`.

## Session 178 — Révision + fin de l'étape 1 HTTP (cookies observés, 400/401/403, scénario de connexion, fiche) + ouverture de l'étape 2 : Node.js et serveur `node:http`

**Durée** : ~2h30 (vendredi). Énergie bonne. Arrêt volontaire.

**🎹 Raccourci** : non abordé.

---

### Révision éclair (3 items, indépendants)

- **Prédire — requêtes HTTP (N+2)** 🟢 : méthodes, adresse vs corps, 500 = le serveur, tout est juste. Précision : « ne répond pas » (aucun code, `ERR_CONNECTION_REFUSED`) ≠ « répond 500 » (a planté en traitant la demande).
- **Déboguer — `Response.json`** : ⚠️ notion jamais enseignée (voir mes erreurs). Réponses justes quand même (200 reçu, `{ status: 404 }` en 2ᵉ argument). **Remarque de Frédéric : `Response` est à enseigner, pas à réviser** → à l'étape 2, comme traduction de `res.status().json()`.
- **Écrire — `localStorage` + JSON** 🟢 : juste. Manque le type de retour `: string[]` demandé par la consigne (sinon `JSON.parse` → `any`).

### Étape 1 (HTTP) — terminée, sauf le critère de validation

- **Cookies observés** sur fr.wikipedia.org en navigation privée 🟢 (compris par l'observation) : `Set-Cookie` dans la réponse → `Cookie` dans la requête suivante, **ajouté automatiquement, sans les attributs** → Application → Cookies. Redirection repérée au passage (`Content-Length: 0` + `Location`).
- Attributs : `Expires` / `Max-Age` (**en secondes**) 🟢 · `Session` = jeté à la fermeture **du navigateur**, pas de l'onglet 🟢 · **`HttpOnly` et `Secure` confondus** 🟡 → corrigé : `HttpOnly` = le JS de la page peut-il le lire ? / `Secure` = ne voyage qu'en HTTPS. Lien avec XSS et `textContent`. · `SameSite` (`None`, `Lax` par défaut) 🟡 lecture.
- **400 / 401 / 403 / 404** : exercice 5/6. Le cas difficile (formulaire sans e-mail → 400) est juste. Erreur : un corps invalide (`prix: "gratuit"`) → 200 au lieu de **400** (validation non pensée). 🆕 **201 Created** pour une création. Piège du vocabulaire : 401 = « non identifié ».
- **Scénario de connexion** : demandé comme critère **avant d'avoir été déroulé** (mon erreur). Tentative : `GET` au lieu de `POST`, `Content-Type` inconnu, mais corps / 401 / 2xx / cookies justes. Cours complet donné ensuite (POST + `Content-Type: application/json` → vérification → identifiant de session → 200 + `Set-Cookie` ou 401 → `Cookie` renvoyé par le navigateur). « Un peu plus clair ».
- **Le format JSON** : « jamais vraiment expliqué » → posé (texte, règles strictes, `stringify` / `parse`) 🟢 compris.
- Une requête ne dépend pas d'un changement d'URL (`fetch`, ressources, `<Link>` de React Router) 🟢.
- **Fiche `claude/fiche-notions-http-laissees-de-cote.md`** créée dans les documents du projet, lue en entier. À retravailler : **CORS** (étape 2) et **HTTPS** (le principe). Comment repérer un proxy (réglages Windows / en-têtes `X-Cache`, `Age`, `Via`) 🟢.
- MDN « Un aperçu de HTTP » lu seul.

### Étape 2 — ouverte : Node.js

- **JavaScript = un langage / Node.js = un environnement** (même moteur V8, autres outils : fichiers, réseau, `process.env` ; ni `document` ni `window`) 🟢 compris. Lien fait : npm, Vite, Prettier et ESLint tournent sur Node.
- Observation `node essai.js` 🟢 : `v24.15.0`, `typeof document` → `undefined`. 🆕 `typeof` sur une variable inexistante ne plante pas. ⚠️ Comparaison faite dans la console de **claude.ai**, qui définit son propre `process` (ligne vide) → test sur `about:blank` non fait.
- **Node → Express → Next.js** = de plus en plus automatisé, de moins en moins visible (analogie formulée par Frédéric, corrigée : « automatisé », pas « performant ») · Next.js n'utilise pas Express 🟢.
- **Décision** : Node n'est pas étudié comme une matière à part, ses notions utiles viennent avec Express.
- **Serveur `node:http`** (`serveur.mjs`, observation, code donné en entier) 🟢 : `GET /montures` → 200 + JSON · `/lunettes` → 404 · logs dans le terminal · requête automatique de Chrome (`/.well-known/…devtools.json`) · en-têtes ajoutés par Node (`Date`, `Connection`…). Prédiction 🟡 : réponse imaginée en objet JS, alors que c'est du texte JSON (guillemets sur les clés). Constat posé : pas de tri par méthode, `if` par adresse, `writeHead` + `stringify` + `end` à la main → ce qu'Express automatise.
- `.mjs` / `.cjs` · modules ES vs CommonJS (`require` = legacy) 🟢 compris (lecture).
- Dossier `C:\dev\essainode\` hors OneDrive (brouillon, pas un dépôt).

---

**Niveaux** : méthodes / adresse vs corps 🟢 · `localStorage` + JSON 🟢 · cookies (trajet) 🟢 observé · `HttpOnly` vs `Secure` 🟡 · `Max-Age` / `Session` 🟢 · `SameSite` 🟡 · 400 / 401 / 403 / 404 🟢 · 201 🟡 nouveau · scénario de connexion 🟡 (déroulé, pas encore reproduit) · JSON comme format 🟢 · Node vs navigateur 🟢 · serveur `node:http` 🟢 compris (observation, rien écrit seul) · ESM / CommonJS 🟢 lecture · `Response` ❌ non enseigné.

**🆕 Notions ouvertes ce jour** : cookies en observation (`Set-Cookie` / `Cookie`, Application → Cookies, attributs) · 201 · 401 vs 403 · scénario de connexion · JSON comme format de texte · Node.js (environnement, `process`) · `node:http` (`createServer`, `req` / `res`, `writeHead`, `end`, `listen`, port) · `.mjs` / `.cjs`, ESM / CommonJS · `typeof` sur une variable inexistante.

**✅ Dettes soldées** : **étape 1 HTTP terminée** (sauf le critère de validation, à passer à froid).

**⚠️ Mes erreurs**
1. **`Response.json` mis en révision sans avoir été enseigné**, la même erreur que pour `metadata`. Correctif : avant de tirer un item, vérifier que la notion a eu un **cours et une pratique**, pas seulement un croisement.


**🔄 Cycle de reprise** : **critère de l'étape 1 (schéma de connexion, feuille blanche) → ouverture S179** · cookies (`HttpOnly` / `Secure`) → N+2 ≈ S180 · 400 / 401 / 403 + 201 → N+2 ≈ S180 · HTTP parties 1-2 → N+5 ≈ S181 (N+2 tenu) · Node vs navigateur → N+2 ≈ S180 · `bind` → recroiser en code réel · `params` / `searchParams` → recroiser.

**🔄 Rotation** : **entrent** — `HttpOnly` (qui peut lire) vs `Secure` (par où ça voyage) · 401 (qui es-tu ?) vs 403 (pas le droit) · 201 vs 200 · `Max-Age` en secondes · JSON = texte (guillemets sur les clés) · `typeof` sur une variable inexistante. **Sort (jamais tiré avant d'être enseigné)** — `Response.json(corps, { status })`, à voir à l'étape 2. **Restent** — adresse vs corps · familles de codes · `.get()` JS vs GET HTTP · cache vs `localStorage` · dates · `onClick` → `'use client'` · `name` = clé du `FormData`.

**🗑️ Instructions à mettre à jour**
- §10 (documents du projet) : ajouter `claude/fiche-notions-http-laissees-de-cote.md`.
- `feuille-de-route-phase2-unique-S177.md` : étape 1 terminée (critère restant), étape 2 commencée (Node).

**⏭️ Prochaine étape — S179**
1. Ouverture : énergie → **critère de l'étape 1 à froid** (schématiser la connexion sur une feuille blanche) → révision éclair courte.
2. **Étape 2 — premier projet Express** : nouveau dépôt (nom à choisir), npm, `"type": "module"`. Version d'Express, procédure d'installation et outillage TypeScript **à vérifier dans la doc avant de les donner** (Express 5.x vu sur la doc S178). Réécrire `serveur.mjs` en Express et comparer les deux.
3. Thunder Client : à vérifier avant installation.
4. `Response` : enseigné comme traduction Next.js de `res.status().json()`, quand Express sera en place.

## Session 179 — Critère étape 1 (HTTP) + déplacement hors OneDrive + étape 2 : premier serveur Express en TypeScript

**Durée** : ~2h15 effectives (samedi). Énergie bonne. Arrêt volontaire (fin du temps disponible).
*(Vendredi soir, + ~30 min : lecture solo MDN « Utiliser les cookies HTTP ».)*

**🎹 Raccourci** : aucun nouveau raccourci utilisé.

---

### Critère de validation de l'étape 1 (scénario de connexion, à froid)

- 🟢 Juste sans aide : POST · `Content-Type: application/json` · identifiants dans le corps · 200 + cookie ou 401 · 5xx ajouté seul.
- 🟡 Avec aide : nom des en-têtes (`Set-Cookie` trouvé à moitié, `Cookie` donné) · étape de vérification par le serveur (ajoutée sur question) · **navigation confondue avec une redirection** (« l'URL change donc 3xx ») → tableau : clic sur un lien = un GET → 200 / redirection = le serveur décide, 3xx + `Location`, deux requêtes (rapprochement `<Link>` / `<Navigate>`) 🟢 compris.
- Idée du badge d'accès + HTTP sans mémoire : juste, avec ses mots.
- Nuance donnée : corps ≠ secret (lisible dans Réseau), c'est HTTPS qui protège le trajet.
- **Étape 1 validée.** Le scénario reviendra en code à l'étape 4.

### Révision éclair (2 items, indépendants)

- **Prédire — dates natives** 🟡 : `getFullYear` / `getMonth` (11) / `getMonth() + 1` justes. `getDate()` confondu avec l'affichage complet (→ 25) · `getDay()` répondu « Friday » (→ 5, nombre, 0 = dimanche).
  **Demande de Frédéric** : recroiser les dates (natif + date-fns) **en conditions réelles, doc ouverte, pas en révision éclair**, quand un vrai besoin se présentera (pas forcément la prochaine séance).
- **Déboguer — hook d'accès sans garde** 🟢 : garde + `throw` + `return` justes du premier coup. Le « pourquoi » (`null` hors Provider → narrowing) donné.

### Déplacement hors OneDrive (fait par Frédéric, PC portable)

- Bureau sorti de OneDrive : `[Environment]::GetFolderPath("Desktop")` → `C:\Users\fred_\Desktop` ✅.
- `nextjs-atelier` : pnpm a détecté l'ancien chemin absolu (`Unexpected virtual store location`) et a reconstruit `node_modules` seul (100 % réutilisé), `pnpm dev` OK, pages en 200.
- `git remote -v` expliqué 🟢. Vérifications Git faites.
- **PC fixe** : Frédéric ne pense pas qu'il soit sous OneDrive → à vérifier à la prochaine séance sur le fixe.
- Mise à jour de pnpm (12.30.1) proposée par le terminal via `Invoke-WebRequest | Invoke-Expression` → refusée, règle maintenue.

### Étape 2 — premier projet Express (`express-atelier`, `Desktop\Repo GitHub\`, npm)

- **Sources vérifiées** : expressjs.com « Installing » (Express 5.x, Node ≥ 18, TS en lançant `node src/app.ts` sans compilation, Node ≥ 22.18) · typescript-eslint « Dependency Versions » (TS pris en charge `>=4.8.4 <6.1.0`, pas la 7) · nodejs.org « Previous Releases » (Node 24 et 26 tous deux LTS).
- Installation : `express` en `dependencies`, `typescript` + `@types/express` + `@types/node` en `devDependencies`.
- 🟡 → 🟢 `compilerOptions` collé dans `package.json` (clé ignorée sans erreur) → déplacé dans `tsconfig.json` (config recommandée par la doc Node). Rôle de chaque fichier : npm lit `package.json`, TypeScript lit `tsconfig.json`.
- **Versions** : TS 7 installé par défaut → **TS `~6.0.2`** (typescript-eslint ne prend pas la 7, doc vérifiée) · `@types/node` 26 → **24** (aligné sur le Node installé). Question de Frédéric « pourquoi ne pas monter Node ? » → légitime : Node 26 est LTS. **Décision** : mise à jour vers Node 26 **hors séance, sur les deux PC le même jour**, puis `@types/node` à 26.
- **`"type": "commonjs"` (ajouté par npm 11) → `"module"`** : contre-épreuve faite par Frédéric → erreur TS 1295 vue dans VS Code **avant** l'exécution, solution lue dans le message lui-même 🟢. Le champ `main` = point d'entrée d'une bibliothèque, inutile ici 🟢.
- **Premier serveur** (code de la doc) : ligne par ligne + tableau `node:http` ↔ Express (tri par méthode et par adresse, `writeHead` / `end` → `res.send`, 404 automatique, `listen`) 🟢 compris.
- **Observations dans Réseau** 🟢 : `res.send` → 200 + `text/html; charset=utf-8` · `/lunettes` → `Cannot GET /lunettes` en 404 automatique · **304** compris par le couple `ETag` (réponse) / `If-None-Match` (requête), même mécanique d'aller-retour automatique que `Set-Cookie` / `Cookie` · `X-Powered-By: Express` · case « Désactiver le cache » (cochée pour voir la vraie réponse en dev).
- **Scripts** : `dev` = `node --watch src/app.ts` · `typecheck` = `tsc --noEmit` → « exécuter (Node efface les types) ≠ vérifier (`tsc` les lit) » 🟡 → 🟢 **compris par l'observation** (`const prix: number = "cent"` : le serveur tourne, `typecheck` signale l'erreur). Callback de `listen` (message au démarrage).
- **Exercice `GET /montures` + `res.json`** 🟢 : juste du premier coup (constante typée hors de la route). Détails : points-virgules (→ Prettier), callback de `listen` absent dans la version finale.
- **Fin de séance** : `.gitignore`, Prettier, ESLint + typescript-eslint (`typescript` retiré de la commande de la doc pour ne pas réinstaller la 7), dépôt GitHub → **état à confirmer en ouverture**.

---

**Niveaux** : scénario de connexion 🟢 (validé) · navigation vs redirection 🟡 (compris sur tableau) · en-tête `Cookie` 🟡 · dates natives 🟡 · hook d'accès + garde 🟢 · `package.json` vs `tsconfig.json` 🟢 · `"type"` / ESM 🟢 · versions et compatibilités (TS 7, `@types/node`) 🟢 compris · Express : `app.get` / `req` / `res` / `res.send` / `listen` 🟢 compris · `res.json` 🟢 (écrit seul) · ETag / 304 🟢 observé · `tsc --noEmit` vs exécution 🟢 observé · `node --watch` 🟢.

**🆕 Notions ouvertes ce jour** : Express 5 (`express()`, `app.get`, `req` / `res`, `res.send`, `res.json`, `app.listen` + callback, 404 automatique) · TypeScript exécuté par Node (*type stripping*) · `tsconfig.json` pour Node (`nodenext`, `erasableSyntaxOnly`, `verbatimModuleSyntax`) · champ `"type"` et champ `main` du `package.json` · LTS de Node · ETag / `If-None-Match` · `X-Powered-By`.

**✅ Dettes soldées** : **étape 1 HTTP validée** · déplacement hors OneDrive (PC portable).

**⚠️ Mes erreurs**

**🔄 Cycle de reprise** : Express (`app.get`, `res.send` / `res.json`) → N+2 ≈ S181 · exécuter vs vérifier (`tsc --noEmit`) → N+2 · navigation vs redirection + en-tête `Cookie` → recroiser · cookies (`HttpOnly` / `Secure`) et 400 / 401 / 403 + 201 → N+2 prévu S180 · Node vs navigateur → N+2 ≈ S180 · `bind` et `params` / `searchParams` → recroiser.

**🔄 Rotation** : **entrent** — clic sur un lien (navigation, 200) vs redirection (3xx + `Location`, deux requêtes) · `Set-Cookie` (réponse) / `Cookie` (requête) · `getDate` (jour du mois) / `getDay` (jour de la semaine, nombre) en lecture seulement · `package.json` (npm) vs `tsconfig.json` (TypeScript) · exécuter vs vérifier les types. **Sort** — rien. **Restent** — `HttpOnly` vs `Secure` · 401 vs 403 · 201 vs 200 · JSON = texte · adresse vs corps · `onClick` → `'use client'` · `name` = clé du `FormData`.

**🗑️ Instructions à mettre à jour**
- §2 (dépôts) : ajouter `express-atelier` (npm, `main`) · dépôts du PC portable désormais dans `C:\Users\fred_\Desktop\Repo GitHub\` (hors OneDrive).
- §5 : Node 24 → passage à Node 26 LTS prévu (deux PC) · TypeScript : rester en `~6.0.2` tant que typescript-eslint ne prend pas la 7.
- §10 / feuille de route : étape 1 ✅ validée, étape 2 commencée.

**⏭️ Prochaine étape — S180**
1. Ouverture : énergie → **confirmer l'état de fin de séance** (`.gitignore`, Prettier, ESLint, `npm run lint`, dépôt GitHub poussé), finir ce qui manque.
2. Révision éclair (N+2 cookies / 401-403-201 / Node vs navigateur, sur un autre code).
3. **Étape 2, suite** : `GET /montures/:id` (`req.params`) + 404 quand l'`id` n'existe pas (`res.status(404).json(...)`) → puis `Response.json(corps, { status })` enseigné comme traduction Next.js.
4. Thunder Client : à vérifier avant installation.
5. Hors séance : Node 26 + mise à jour de pnpm (méthode de la doc) sur les deux PC le même jour · vérifier le chemin des dépôts sur le PC fixe.

## Session 180 — Révision (Node, codes, cookies) + étape 2 Express : `req.params`, `res.status(404)`, `req.query`, tutoriel Routage (`next`, `app.route`, `express.Router`, `app.use`)

**Durée** : ~5h15 (dimanche, PC fixe). Énergie bonne. Arrêt : fin du temps disponible. **Avance prise volontairement pour la semaine de Noël.**

**🎹 Raccourci** : aucun.

**État de fin S179 confirmé par Frédéric** : `.gitignore` (`.env`, `node_modules`), Prettier, ESLint + typescript-eslint, script `lint`, dépôt GitHub `express-atelier` poussé. Projet cloné et fonctionnel sur le PC fixe.

---

### Révision éclair (3 items, indépendants, en prédiction)

- **Node vs navigateur** 🟡 : `window` / `document` → `undefined` ✅. `typeof process` inconnu (→ `"object"`). « fin » prédit à tort : une erreur non attrapée (`ReferenceError`) **arrête le script**. Question : « `.js` = navigateur ? » → l'extension dit la langue, c'est **le lancement** qui décide de l'environnement. Erreurs ESLint `no-undef` sur `essai.js` (environnement non déclaré, option `globals` de mémoire) : expliquées, non traitées. `essai.js` à supprimer : **non confirmé**.
- **Codes de statut** 🔴 : A 200 (→ 201), B 3xx (→ 401), C 2xx (→ 400), D 3xx (→ 403), E 4xx sans chiffre (→ 404). « Tu ne m'as pas parlé d'autre chose » : vu en S178 avec exercice, **n'a pas tenu**. Cours refait : image du comptoir (2xx fait / 3xx ailleurs / 4xx votre demande / 5xx nous) + **4 questions dans l'ordre** (qui es-tu ? 401 → droit ? 403 → bien rempli ? 400 → existe ? 404) + 201 = création. Nuance : page protégée → redirection 3xx vers `/connexion` / API → 401.
- **Cookies** 🔴 : « le cookie = toute la ligne `Set-Cookie` », « pas enseigné ». Raisonnement juste sur l'expiration (b). Cours refait : une ligne = un cookie · `nom=valeur` / consignes (image du badge : recto montré, consignes au dos) · `Cookie` ne renvoie que les `nom=valeur` · `Max-Age` en secondes · `HttpOnly` / `Secure`.
- **Constat** : la théorie HTTP de S176-S178 (codes 4xx, lecture d'un `Set-Cookie`) ne tient pas sans code → à recroiser **dans Express**, pas en théorie.

### Organisation

- Favoris Chrome rangés par rôle (Langages, Frameworks, Back-end, Style & icônes, Paquets npm, Outils, Données, Comptes) + docs ajoutées (MDN, codes HTTP MDN, TypeScript Handbook, Node.js, Learn Next.js, ESLint, npmjs).
- **Méthode Express** : doc officielle (expressjs.com, onglet TypeScript) comme fil conducteur → il lit, note ses questions → reprise ensemble → exercice. Générateur Express et modèles Jade/Pug expliqués : lecture seulement (pages HTML, CommonJS).

### Express — routes et requêtes

- **`app.METHOD(CHEMIN, HANDLER)`** 🟢 : résumé juste seul après « Routage de base ».
- **Tester POST / PUT / DELETE** par `fetch` dans la console, depuis la page du serveur 🟢. Piège rencontré : la page 404 d'Express envoie `Content-Security-Policy: default-src 'none'` → `fetch` bloqué depuis cette page. Prédictions justes (`Cannot PUT /` en 404). Initiative : POST qui renvoie la liste → convention expliquée (POST = création, 201).
- **`res.status` (propriété) vs `res.text()` (méthode → promesse → `await`)** 🟢 compris, observé (`Promise {<pending>}` sans `await`). Image de l'enveloppe.
- **`req.params`** 🔴 → 🟢 : « rien compris, ça sort d'où ? je croyais que c'était Next.js » → refait depuis le début (problème : une route par monture impossible → `:id` + `useParams` de React Router → tableau React Router / Next.js / Express → `req` = la requête reçue → trajet d'une valeur). Observé : `{ id: '2' }`, `string`. Conversion d'abord par `String(m.id)` dans le `find` (défendable) → norme : `Number()` **une fois, à l'entrée**.
- **Exercice `GET /montures/:id` + `res.status(404).json()` + `return`** 🟢 du premier coup. `Number()` laissé dans le callback du `find` (recalculé à chaque élément, remarque faite **trois fois** dans la journée). `/montures/abc` prédit en 5xx → 404 observé : `NaN` est une valeur, pas une erreur ; `NaN !== NaN`. Nuance : bien formé mais absent → 404 / mal formé → 400 (validation, étape 4).
- **`req.query`** 🟢 : prédictions 2-3 justes ; 1 → `{}` (pas `undefined`) ; 4 → tableau (proposé avec accolades sans clés). Type `string | ParsedQs | (…)[] | undefined` expliqué → narrowing `typeof … !== "string"`. **Exercice `?prixMax=` écrit avant de lire la consigne** : structure juste ; `>` puis `<` → `<=` trouvé après le **test pile sur la limite**. Prédictions des cas tableau et `abc` justes, avec la raison.

### Tutoriel « Routage » (lu, beaucoup de questions)

- Handler dans une `const` + `Request<{ … }>` (tiroir des `params`, déduction automatique si le handler est écrit dans `app.get`) 🟢 compris (lecture) · `function` vs flèche : style.
- Joker `*nom` (tableau de morceaux) 🟡 survol.
- **`next()` / `next('route')`** 🔴 → 🟢 : « sauter à la route suivante ? » → image de la **liste parcourue de haut en bas** + deux routes sur le même chemin, valeur suivie. Remarque juste : « ça revient au même que mon `if` » → oui, `next('route')` est rare. `'route'` = valeur spéciale ; toute autre valeur → erreur.
- Plusieurs handlers / tableaux 🟢 : **motif du middleware trouvé seul** (contrôles qui passent la main, dernière fonction qui répond).
- Méthodes `res` triées (indispensables / à reconnaître / inutiles pour une API) · règle : toujours répondre ou appeler `next()`.
- `app.route()` 🟢 (« un `switch` sur la méthode »).
- **`express.Router` + `app.use`** 🟡 : « très compliqué, à moitié tordu » (trois notions empilées : export par défaut, montage, middleware). `app.use` (préfixe) vs `app.all` (exact) 🟡. **`export default` : nom choisi par l'importateur** 🟢, enfin compris sur un cas réel ; `router` renommé `birds` de lui-même. Prédiction `/birds/pigeon` : terminal ✅, navigateur → 404 (après correction).
- **Expérience seule** : `next()` après `res.send` → `ERR_HTTP_HEADERS_SENT` → **une requête = une réponse** 🟢. Pile lue : première ligne qui pointe vers son fichier.
- Erreur ts(2834) : import relatif sans extension en `nodenext` + `birds.ts` à la racine → déplacé dans `src/`, `import birds from './birds.ts'` → fonctionne.
- **Middleware** : définition en une phrase seulement. Chapitre reporté à mardi (décision commune).

---

**Niveaux** : Node vs navigateur 🟡 · codes 4xx + 201 🔴 → cours refait · lecture d'un `Set-Cookie` 🔴 → cours refait · `app.METHOD` 🟢 · `fetch` en console 🟢 · `res.status` vs `res.text()` 🟢 · `req.params` 🟢 compris (après refonte) · `Number()` à l'entrée 🟡 (sue, placée dans le callback) · `res.status(404).json()` + `return` 🟢 · `NaN` 🟢 · `req.query` + narrowing `typeof` 🟢 · valeur limite (`<=`) 🟡 · `next()` / ordre de la liste 🟢 compris · `app.route()` 🟢 · `express.Router` / `app.use` 🟡 · `export default` + nom libre 🟢 · une requête = une réponse 🟢 (observé) · `Request<…>` 🟢 lecture · joker `*` 🟡 survol.

**🆕 Notions ouvertes ce jour** : `req.params` · `res.status()` · 404 « métier » vs 404 automatique · `req.query` + `ParsedQs` · `next()` / `next('route')` / `NextFunction` · plusieurs handlers par route · `app.route()` · `express.Router` · `app.use` (préfixe, montage) vs `app.all` · méthodes `res` · `ERR_HTTP_HEADERS_SENT` · CSP de la page d'erreur Express · extension obligatoire en `nodenext` · générateur Express / modèles Jade (lecture).

**✅ Dettes soldées** : aucune.

**📄 Fiche créée** : `notions-routage-express.md` (tableau des notions du tutoriel Routage + « aussi vu aujourd'hui ») — conservée par Frédéric, hors documents du projet.

**⚠️ Mes erreurs**

**📌 Décisions de Frédéric**
- **Express en profondeur, doc officielle en support, « on ne bâcle pas »** (selon lui, beaucoup d'offres Node + Express : à vérifier avec de vraies annonces en séance plan de candidature).
- Après les deux chapitres middleware : **pratique, pratique**, difficulté croissante jusqu'à quelques cas complexes concrets, sur l'API de stock de montures. Pas seulement des révisions éclair.
- Traduction Next.js (`Response.json(corps, { status })`) reportée à l'étape 5 (grille de traduction).

**🗑️ Instructions à mettre à jour**
- `feuille-de-route-phase2-unique-S177.md`, étape 2 : contenu approfondi (routage complet + `Router`, middleware, `express.json()`, CORS, gestion des erreurs centralisée, API REST cohérente, `.env`, sécurité de base en lecture/pratique légère, tests d'API et déploiement d'une API Node **à vérifier**) · durée **3 à 5 semaines** (estimation de Claude, +1 à 2 semaines) · `Response.json` → étape 5.
- §11 : ajouter la doc Express (expressjs.com, onglet TypeScript) comme support de l'étape 2.
- §5 : en `nodenext`, imports relatifs **avec l'extension `.ts`** · tout le code dans `src/`.

**🔄 Cycle de reprise** : `req.params` + `res.status(404)` → N+2 ≈ S182 · `req.query` + narrowing → N+2 · `express.Router` / `app.use` → **échauffement S181** (routes montures déplacées) · ordre de la liste / `next()` → N+2 · codes 4xx + 201 → recroiser **en code Express** · lecture d'un `Set-Cookie` → N+2, puis en code à l'étape 4 · Node vs navigateur → N+5.

**🔄 Rotation** : **entrent** — les 4 questions des 4xx dans l'ordre (401 → 403 → 400 → 404) · une ligne `Set-Cookie` = un cookie (`nom=valeur` / consignes), `Cookie` ne renvoie que `nom=valeur` · `req.params` toujours en chaîne → `Number()` une fois, avant le `find` · `req.query` toujours un objet / clé absente `undefined` / clé répétée tableau · une requête = une réponse (`ERR_HTTP_HEADERS_SENT`) · `export default` : nom choisi par l'importateur · `NaN` (valeur, `NaN !== NaN`) · `res.status` (propriété) vs `res.text()` (méthode, promesse) · tester la valeur pile sur la limite · `typeof process` / une erreur non attrapée arrête le script. **Restent** — `HttpOnly` vs `Secure` · 201 vs 200 · JSON = texte · adresse vs corps · `onClick` → `'use client'` · `name` = clé du `FormData`.

**⏭️ Prochaine étape — S181 (mardi)**
1. Ouverture : énergie → révision éclair (un 4xx à choisir dans une route Express · une ligne `Set-Cookie` · une notion ancienne).
2. **Échauffement** : routes montures déplacées dans `src/montures.ts` (`express.Router` + `app.use('/montures', …)`).
3. Doc : **« Écriture du middleware »** puis **« Utilisation du middleware »** (`express.json()`), avec les 4 points à chercher (paramètres, `next()`, `app.use` vs `app.get`, l'ordre).
4. Puis série de pratique sur l'API montures : `POST` (201), `PATCH`, `DELETE` (204), middleware maison.
5. Thunder Client : à vérifier avant installation.
6. Hors séance : supprimer `essai.js` · Node 26 + mise à jour de pnpm sur les deux PC le même jour (méthode de la doc).

## Session 181 — Révision + `express.Router` appliqué aux montures + chapitre « Écriture du middleware » + premier middleware bloquant (`verifierId`)

**Durée** : ~2h45 (mardi). Énergie bonne. Arrêt volontaire, exercice terminé.

**🎹 Raccourci** : aucun en cours (sur un besoin réel exprimé en séance).

**État confirmé** : `essai.js` supprimé ✅ · Node 26 + pnpm : **pas encore faits**, les deux PC sont en v24.15.0.

---

### Révision éclair (3 items, indépendants)

- **Compléter — codes de statut dans une route Express** 🟢 : 5/5 (401, 403, 400, 404, 200 par défaut). Guidé par l'ordre du code, sans justifications écrites → à refaire en l'écrivant lui-même.
- **Prédire — deux `Set-Cookie`** 🟢 / 🟡 : nombre de cookies, expiration, `HttpOnly` justes, consignes bien laissées hors de la réponse. Forme de l'en-tête `Cookie` imaginée en JSON (→ `nom=valeur; nom=valeur`, du texte).
- **Déboguer — `IntersectionObserver`** 🟡 → 🟢 : callback = tableau d'entrées, corrigé seul. Deuxième bug (`observe` sur une liste) non signalé, corrigé seul après une question (`forEach`).

### Questions traitées

- **Gestionnaire de paquets** : reconnu au fichier de verrouillage (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `bun.lock`) + champ `packageManager` 🟢.
- **`import express from "express"`** : pas d'accolades (export par défaut) · `Express` (majuscule) = un type · l'import automatique ne le propose pas ici (cause probable, non vérifiée : ancien `export =`) → à écrire à la main 🟢.
- **`require` dans un `.ts`** : testé, aucune erreur dans VS Code car il renvoie `any` → l'absence d'erreur ne prouve rien. Plantage à l'exécution : annoncé, non confirmé.

### `express.Router` appliqué aux montures

- Routes, interface et données déplacées dans `src/montures.ts`, `app.use('/montures', montures)`, `Number()` sorti du `find`. 5 tests ✅.
- **Précision de Frédéric : copier-coller des routes, pas reproduit seul** → 🟢 compris / 🟡 non produit. À refaire en page blanche.

### Doc « Écriture du middleware » — lue

- **Définition donnée par lui** : une fonction appelée entre les deux, qui passe avec `next()` ou peut clôturer directement 🟢. Précision : soit elle répond, soit elle appelle `next()`.
- **`requestTime`** 🔴 → 🟢 compris : « j'ai rien compris, ça sert à quoi ? » → débloqué par le problème d'abord (deux fonctions séparées, variable invisible) puis l'image de la fiche atelier. Rapprochement avec le Context fait par lui (différence : `req` ne vit qu'une requête).
- `req` transporte n'importe quelle valeur JS (le texte seul ne concerne que ce qui sort du programme) 🟢.
- **`types/express.d.ts`** : complète le type `Request`, `.d` = déclaration, ses propres types restent dans un `.ts` 🟡 lecture.
- `app.use` sert au routeur **et** aux middlewares, adresse facultative (un routeur est un middleware) 🟢.
- `validateCookies` : l'idée du filtre trouvée seul 🟢. `cookie-parser` (paquet npm) rapproché de `JSON.parse` par lui, `cookieValidator` = fichier local, exemple de la doc incomplet.
- Middleware configurable (parenthèses ou non dans `app.use`) 🟡 lecture.
- HTML dans `res.send` : rapproché de `innerHTML` par lui 🟢.
- **Test libre (`req.lapin`)** : juste, mais le `console.log` était cherché dans F12 → il s'affiche dans le **terminal**. « Pas encore le réflexe. »

### Exercice — `verifierId` (écrit seul)

- Structure juste du premier coup (réponse 400 + `return`, sinon `next()`).
- Erreur : `Number()` oublié → `Number.isNaN("abc")` vaut `false`. Corrigé seul après une question.
- Branché d'abord par `router.use("/:id", …)` (fonctionne, mais plus large) → remplacé par `router.get("/:id", verifierId, …)`. 4 tests ✅.

---

**Niveaux** : codes 4xx 🟢 (guidé) · lecture d'un `Set-Cookie` 🟢 · forme de l'en-tête `Cookie` 🟡 · `IntersectionObserver` 🟡 · `express.Router` + `app.use` 🟢 compris / 🟡 non reproduit seul · middleware simple 🟢 · middleware bloquant 🟢 (écrit seul, une correction) · information rangée dans `req` 🟢 compris · `Number.isNaN` 🟡 · ordre des middlewares 🟢 compris (expliqué, non testé) · `.d.ts` 🟡 lecture · middleware configurable 🟡 lecture.

**🆕 Notions ouvertes ce jour** : écrire un middleware (`req`, `res`, `next`) · middleware bloquant · middleware sur une seule route · propriété ajoutée à `req` · `types/express.d.ts` (`declare global`) · middleware configurable · `cookie-parser` (de nom) · `Number.isNaN` en validation.

**✅ Dettes soldées** : aucune.

**⚠️ Mes erreurs**

**📌 Demande de Frédéric** : pratiquer beaucoup le Router et les middlewares prochainement, pour vraiment les ancrer.

**🔄 Cycle de reprise** : `req.params` + 404 et `req.query` + `typeof` → N+2 ≈ S182 · middleware bloquant → N+2 ≈ S183 · `express.Router` → page blanche, sur une autre ressource (ex. verres) · codes 4xx + 201 → à écrire seul dans l'API · `Set-Cookie` / `Cookie` → en code à l'étape 4 · Node vs navigateur → N+5.

**🔄 Rotation** : **entrent** — `Number.isNaN` ne convertit pas (`"abc"` → `false`) · un middleware répond **ou** appelle `next()` · la console s'affiche là où le code tourne (terminal / F12) · en-tête `Cookie` = texte `nom=valeur; …`, pas du JSON · parenthèses ou non dans `app.use` · `IntersectionObserver` (tableau d'entrées, `observe` élément par élément). **Restent** — `HttpOnly` vs `Secure` · 201 vs 200 · `req.query` (clé absente / répétée) · une requête = une réponse · `export default` : nom libre · adresse vs corps · `onClick` → `'use client'` · `name` = clé du `FormData`.

**⏭️ Prochaine étape — S182 (mercredi)**
1. Ouverture : énergie → révision éclair (dont `req.query` ou `req.params` sur un autre code, et une notion ancienne).
2. Doc **« Utilisation du middleware »** (pas encore lue) : à fond pour `express.json()`, le reste en rapide. Deux questions : où range-t-il ce qu'il a lu ? Pourquoi avant les routes ?
3. **Premier `POST /montures`** (`req.body`, 201, 400 si le corps est invalide), puis `PATCH` et `DELETE` (204) en réutilisant `verifierId`.
4. Router en page blanche sur une autre ressource.
5. Thunder Client : à vérifier avant installation (utile dès le `POST`).
6. Hors séance : Node 26 + mise à jour de pnpm sur les deux PC le même jour (méthode de la doc).

## Session 182 — Révision + doc « Utilisation du middleware » + `express.json()` / `req.body` + premiers `POST` (201, 400)

**Durée** : ~2h15 (mercredi). Énergie bonne. Arrêt volontaire.

**🎹 Raccourci** : non abordé.

---

### Révision éclair (3 items, indépendants)

- **Prédire — `req.query` + `typeof` (N+2)** 🟢 / 🟡 : clé absente et clé simple justes · clé répétée : bonne conclusion, mais valeur écrite `{"a", "b"}` au lieu d'un **tableau** (2ᵉ fois) · `?traitement=` prédit « les 3 » → `""` est une chaîne, donc `[]`.
- **Déboguer — ordre des routes (`/clients/:id` avant `/clients/nouveaux`)** 🟢 : cause trouvée seul (`:id` attrape `nouveaux`, `NaN`). Solution proposée : `next('route')`, valable, mais `return` et paramètre `next` oubliés. Norme donnée : adresse fixe **avant** adresse variable.
- **Écrire — `Set` (notion ancienne)** 🟡 : bon outil, doublons supprimés, mais résultat laissé en `Set` (pas un tableau) et `.map()` utilisé comme un `forEach`. Forme donnée : `[...new Set(tab.map(…))]`.

### Doc « Utilisation du middleware » — lue

- Questions traitées : `req.originalUrl` (vs `req.url`, préfixe retiré dans un routeur monté) 🟢 lecture · `router.use` puis `router.get` : les deux s'exécutent si `next()` 🟢 · `next()` vs `next('route')` 🟢 (reformulé juste : fonction suivante / route suivante) · `req.headers['x-auth']` 🟡 lecture.
- Fin du chapitre « pas sûr d'avoir compris » → triée : `express.json()` à fond, le reste reporté (middleware d'erreur à 4 paramètres, `cookie-parser`).

### `express.json()` / `req.body` — 🔴 → 🟡

- Observation faite : sans → `undefined`, avec → `{ marque: 'Oakley', prix: 150 }`, lu dans le terminal.
- 🔴 **Bloqué longtemps sur « pourquoi `undefined` ? »**. Il pensait que `console.log` ne savait pas lire du JSON. Débloqué par une réponse courte à sa vraie question : `console.log` n'y est pour rien, **`req.body` était vide**, parce qu'Express ne lit pas le corps tout seul (il peut contenir n'importe quoi).
- `app.use(express.json())` : une fois, en haut de `app.ts`, pour toutes les routes 🟢 compris. Sur une seule route (`limit`) = cas rare.
- **Ressenti** : « pas du tout évident à comprendre pour l'instant, je commence tout juste à apercevoir le fonctionnement ».

### `POST /montures` (construit par étapes, avec corrections)

- Ajout + 201 🟢 · `id` oublié d'abord, puis ajouté seul, avec le spread dans le bon ordre · champs choisis un par un.
- Validation `typeof … ||` + `return` 🟢 du premier coup · **404 mis au lieu de 400** 🟡 → corrigé, 400 observé. Tests ✅.
- Lire le message d'erreur : `console.log(erreur)` essayé → `res.json()` ou Réseau → Réponse.

### `POST /verres` (15 min, sans regarder `montures.ts`)

- 🟢 Schéma **lire → vérifier → enregistrer → répondre** sorti seul, 400 / 201 justes, `fetch` réécrit de mémoire.
- 🟡 Trois erreurs : chemin `"post"` au lieu de `"/"` (→ 404) · `return` oublié après la 400 · `push` renvoie la **longueur**, pas l'élément. Correction donnée ; tests après correction **non confirmés**.
- Frédéric : « des erreurs bêtes, à pratiquer ».

---

**Niveaux** : `req.query` 🟢 (valeur vide / répétée 🟡) · ordre des routes 🟢 · `Set` → tableau 🟡 · `next()` vs `next('route')` 🟢 compris · `req.headers` 🟡 lecture · `express.json()` / `req.body` 🟡 · `POST` + 201 🟡 (schéma acquis, syntaxe à pratiquer) · validation `typeof` + 400 🟢 / `return` 🟡 · 400 vs 404 🟡 · retour de `push` 🟡.

**🆕 Notions ouvertes ce jour** : `express.json()` · `req.body` · route `POST` complète (201 + élément créé) · validation du corps (400) · `req.originalUrl` / `req.url` · `req.headers` · `next('router')` (de nom) · option `limit`.

**✅ Dettes soldées** : aucune. Doc « Utilisation du middleware » lue.

**⚠️ Mes erreurs**
- **Trois tests donnés en un seul message, puis consigne réécrite autrement** : « tu viens de changer les consignes », exercice perdu de vue. **Correctif** : une action par message, et ne pas reformuler une consigne en cours.

**🔄 Cycle de reprise** : `POST` complet (`req.body`, 201, 400) → **page blanche en S183**, puis N+2 ≈ S185 · middleware bloquant → N+2 ≈ S183 · `req.params` / `req.query` / ordre des routes → N+5 ≈ S185 · `express.Router` en page blanche → non fait (squelette donné pour les verres) · codes 4xx → continuer dans l'API · Node vs navigateur → N+5 ≈ S185.

**🔄 Rotation** : **entrent** — `return` après une réponse d'erreur · `push` renvoie la longueur · le 1ᵉʳ argument d'une route est une adresse, pas la méthode · 400 (mal rempli) vs 404 (n'existe pas) · `express.json()` absent → `req.body` `undefined` · `?cle=` → `""` / clé répétée → tableau · adresse fixe avant `:id` · `[...new Set(…)]` · `map` vs `forEach`. **Restent** — `Number.isNaN` ne convertit pas · un middleware répond **ou** appelle `next()` · terminal vs F12 · en-tête `Cookie` = texte · `HttpOnly` vs `Secure` · 201 vs 200 · `IntersectionObserver` · `onClick` → `'use client'` · `name` = clé du `FormData`.

**⏭️ Prochaine étape — S183**
1. Ouverture : énergie → révision éclair courte (dont un middleware bloquant, sur un autre code).
2. **`POST` en page blanche sur une nouvelle ressource**, routeur compris (fichier, `express.Router`, `GET`, `POST`, branchement dans `app.ts`).
3. Ensuite seulement : `DELETE /montures/:id` (204, réutilise `verifierId`), puis `PATCH`. Attention : `id: length + 1` peut créer des doublons après une suppression.
4. Plus tard : cas du corps absent (`req.body` `undefined` → la déstructuration plante), puis middleware d'erreur à 4 paramètres.
5. Thunder Client : à vérifier avant installation.
6. Hors séance : supprimer la route provisoire `/essai` dans `app.ts` · Node 26 + mise à jour de pnpm sur les deux PC le même jour (état non abordé en S182).

## Session 183 — Révision + `POST` en page blanche (`accessoires`) + `DELETE` et `PATCH` sur les montures : CRUD complet

**Durée** : ~2h15 (jeudi 24 décembre). Énergie bonne. Arrêt : fin du temps disponible, bloc terminé.

**🎹 Raccourci** : non abordé.

---

### Révision éclair (3 items, indépendants)

- **Écrire — middleware bloquant `verifierPage` (N+2)** 🟢 : les 4 cas passent, `return` présent. Superflu : `typeof` après un `Number()` (toujours un nombre, `NaN` compris) et `res.status(200)` avant `next()`. Négatifs non gérés (→ `page < 1`).
- **Déboguer — `@keyframes`** 🟢 : 3 erreurs sur 3 (syntaxe Tailwind dans le CSS, `opacity: 100`, durée absente), avec MDN pour l'ordre d'`animation`.
- **Prédire — `useState` (deux `stock + 1`, puis `prev => prev + 10`)** 🟢 : console 5, bouton 16, juste malgré un doute entre 15 et 16.

### `POST /accessoires` — page blanche, routeur compris

- 🟢 De mémoire : `express.Router`, branchement, `GET`, `POST` sur `"/"`, 201 avec l'élément créé. Les erreurs S182 sur le chemin et sur `push` ne sont pas revenues.
- 🟡 1ʳᵉ version **sans validation**, et `enStock` fixé à `true` au lieu d'être lu dans le corps.
- Validation `typeof` des trois champs juste ensuite, mais 🔴 **`return` oublié après la 400** (2ᵉ fois en deux jours). Question trop vague de ma part → il a changé la condition, qui était bonne, en `Number.isNaN(prix)`. Réponse donnée : sans `return`, le client reçoit une 400 mais la donnée est quand même enregistrée.
- Repère donné : `req.params` / `req.query` = texte → `Number()` + `Number.isNaN` · `req.body` = types conservés → `typeof`.
- Tests ✅. « Je suis quand même content de moi. »

### `DELETE /montures/:id`

- `findIndex` + `splice` + 204 + `.end()`. A proposé une boucle `for` à la place → comparaison faite, **a formulé seul le sens de `-1`** 🟢.
- **Question de fond** : « dans un panier, on n'est pas sur la page `/2` » → adresse de la page (barre du navigateur) ≠ adresse de la requête (`fetch`) · l'`id` dit quel article, le cookie dit qui demande. Réponse donnée, sans exercice dessus.
- Écriture : `verifierId`, 404 et `return` justes · oublis : `"/id"` sans les deux-points, `splice` absent → corrigé seul une fois l'étape manquante signalée.
- `length + 1` crée des doublons après une suppression : **il l'avait déjà repéré**. Solution donnée : compteur `prochainId` hors des routes (mise en place **non confirmée**).

### `PATCH /montures/:id`

- Différence avec `POST` : un champ absent (`undefined`) = « n'y touche pas ».
- **Principe de la validation par schéma trouvé seul** (« une boucle sur `data` plutôt que plusieurs contrôles »). Sa version, qui boucle sur `data` et compare à `TYPES_ATTENDUS`, est meilleure que la mienne : elle refuse aussi les champs inconnus. Lien fait avec Zod (étape 4).
- `for...in` (clés) vs `for...of` + `Object.entries` (clés et valeurs) : vu à sa demande.
- `Object.assign` (modifie l'objet) vs spread (nouvel objet, à replacer dans le tableau) 🟢 : différence reformulée juste, avec le contraste React. `{ ...monture, data }` écrit sans étaler `data` 🟡.
- Route assemblée seul, les deux `return` présents 🟢. **7 tests sur 7** (4 `PATCH`, 3 `DELETE`), par un script de test que j'ai fourni.

---

**Niveaux** : middleware bloquant 🟢 (N+2 tenu) · `@keyframes` 🟢 · updater `prev =>` 🟢 · `express.Router` en page blanche 🟢 · `POST` 🟢 structure / 🟡 validation oubliée au départ · `return` après une réponse d'erreur 🟡 (tenu dans `DELETE` et `PATCH`) · `typeof` vs `Number.isNaN` selon la source 🟡 · `DELETE` + 204 🟢 (deux oublis) · adresse de la page vs adresse de la requête 🟡 (expliqué) · `PATCH` 🟡 (construit avec aide) · validation par boucle et liste de types 🟡 · `Object.assign` vs spread 🟢 compris.

**🆕 Notions ouvertes ce jour** : `router.delete` · 204 + `.end()` · `router.patch` (modification partielle) · validation par liste de types attendus · refus des champs inconnus · compteur d'`id` hors des routes · `for...in` sur un objet.

**✅ Dettes soldées** : `express.Router` en page blanche · micro-tâche `for...in` (vue en contexte, pas écrite par lui).

**⚠️ Mes erreurs**

**🔄 Cycle de reprise** : `POST` complet → N+2 ≈ S185 · `DELETE` et `PATCH` → N+2 ≈ S185, puis N+5 ≈ S188 · middleware bloquant → N+5 ≈ S186 · `req.params` / `req.query` / ordre des routes → N+5 ≈ S185 · Node vs navigateur → N+5 ≈ S185 · **CRUD complet en page blanche sur une nouvelle ressource** → dans quelques séances.

**🔄 Rotation** : **entrent** — `typeof` (corps JSON) vs `Number()` + `Number.isNaN` (adresse) · 204 sans corps (`.end()`, pas de `res.json()` côté client) · `=== -1` et pas `!position` · `undefined` dans un `PATCH` = champ non envoyé · adresse de la page vs adresse de la requête · `Object.assign` (modifie le 1ᵉʳ argument) vs spread · `for...in` vs `for...of`. **Sortent** — `@keyframes` (tenu) · 1ᵉʳ argument d'une route = une adresse · `push` renvoie la longueur. **Restent** — `return` après une réponse d'erreur · 400 vs 404 · `express.json()` absent → `undefined` · `?cle=` → `""` / clé répétée → tableau · adresse fixe avant `:id` · `[...new Set(…)]` · `map` vs `forEach` · un middleware répond **ou** appelle `next()` · terminal vs F12 · en-tête `Cookie` = texte · `HttpOnly` vs `Secure` · 201 vs 200 · `IntersectionObserver` · `onClick` → `'use client'` · `name` = clé du `FormData`.

**🗑️ Instructions à mettre à jour**
- `feuille-de-route-phase2-unique-S177.md`, étape 2 : CRUD des montures fait. Restent du critère de validation : expliquer pourquoi les données disparaissent au redémarrage, expliquer `express.json()`, et refaire les requêtes dans Thunder Client.

**⏭️ Prochaine étape — S184**
1. Ouverture : énergie → **demander l'état** de : `nom` dans `TYPES_ATTENDUS`, compteur `prochainId`, tests de `POST /verres`, route provisoire `/essai`.
2. Révision éclair courte (une notion ancienne + un item de la rotation).
3. **Corps absent** : `req.body` vaut `undefined` → que se passe-t-il dans `POST` et `PATCH` ?
4. **Middleware d'erreur à 4 paramètres** (cours complet, notion nouvelle).
5. Retouche : mêmes clés dans toutes les réponses (`erreur` partout, monture renvoyée directement).
6. Thunder Client : à vérifier dans la doc avant installation.
7. Hors séance : Node 26 + mise à jour de pnpm sur les deux PC le même jour (état non abordé).

## Session 184 — Révision + corps de requête absent (`POST`, `PATCH`) + middleware d'erreur à 4 paramètres + réponses de l'API uniformisées

**Durée** : ~3h (samedi 26 décembre). Énergie bonne. Arrêt volontaire, bloc terminé.

**🎹 Raccourci** : non abordé (`Ctrl+Espace` et `Alt+F12` utilisés en contexte pour explorer un type).

**État confirmé par le code** : `nom` dans `TYPES_ATTENDUS` ✅ · compteur `prochainId` ✅ · `POST /verres` corrigé ✅ · route `/essai` à remplacer par `/plante` (suppression de `/essai` non vérifiée). **Node 26 + pnpm : question posée, sans réponse.**

---

### Révision éclair (2 items, indépendants)

- **Déboguer — `return` oublié après une 404** 🟢 / 🟡 : correction juste, deux réponses envoyées repérées. Croyait que le navigateur ne recevait rien → la 404 **part bien**, c'est la 2ᵉ réponse qui échoue.
- **Écrire — `fetch` en `.then` / `.catch` (notion ancienne)** 🟢 : juste du premier coup (chaîne plate, `return res.json()`, `.catch` en bout).

### Questions traitées

- **CRUD** : le mot n'était pas connu → expliqué à partir de ses propres routes 🟢.
- **ESLint `no-undef`** dans un `.js` : environnement non déclaré, le code tourne quand même 🟢. Essais à écrire dans `brouillon.ts`.
- **« À quoi ça sert de modifier ces erreurs, en entreprise ? »** → débloqué par un scénario concret (ce que voit l'opticien selon que l'API répond 200, 500 ou 400) 🟢.

### Corps absent (`req.body` à `undefined`)

- Prédiction 🟡 : `undefined` juste, mais 400 attendue → 500 observée (la déstructuration plante **avant** la validation).
- `?? {}` 🟡 : deux tentatives avec un **secours rempli de fausses données** (`{ nom: "", prix: 0 }`, puis `TYPES_ATTENDUS`) → « rien reçu » se remplace par « vide ». Reporté ensuite de mémoire dans `verres` et `accessoires` 🟢 (tests 400 non confirmés).
- `PATCH` vide → 400 : première version rendue sans le contrôle, puis écrit juste, `return` compris 🟢.

### Middleware d'erreur — ouvert 🟡

- Doc Express « Error handling » lue en entier, « je n'ai pas tout compris ». `getUserById` (fonction inventée par la doc) et `fs.readFile` (native de Node, erreur transmise avec `next(err)`) expliqués 🟡 lecture.
- Débloqué par l'observation, étape par étape (route `/plante`) : page HTML d'Express → sa fonction répond en JSON 🟢 · **placement tout en bas** prédit juste, avec la raison 🟢.
- **JSON cassé** : pensait que sa validation répondait 400 → `express.json()` plante avant la route. `err.status` observé (`undefined` / `400`).
- **Solution personnelle** : `if (err.status)` + `return` au lieu de `??`, un message par cas 🟢.
- 🟡 **`console.log(err.message)` cherché dans F12** : terminal / navigateur, encore pas réflexe. Repère : seule la réponse traverse.
- Ressenti : « un morceau très compliqué ».

### TypeScript

- **`&` entre deux types** (intersection) : jamais croisé seul → rapproché de `|` 🟡 compris.
- **Trouver les propriétés d'un type** (sa question) : `err.` + `Ctrl+Espace` (ce que le type autorise) · `Alt+F12` (sa définition) · `console.log` (l'objet réel) 🟢. Une `interface` peut être répartie dans plusieurs fichiers (`Error` / `cause`) 🟢 compris.
- `types/express.d.ts` et `req.lapin` : **rôle oublié**, réexpliqué 🟡. Reviendra avec `req.utilisateur` à l'étape 4.

### Uniformisation de l'API

- Convention : erreur → `{ erreur: "…" }`, succès → la donnée directement. `montures.ts` relu en entier, rien à corriger 🟢.

### Critères de validation de l'étape 2

- CRUD complet avec les bons codes ✅ · données perdues au redémarrage ✅ (prédiction juste ; raison précisée : mémoire du programme, pas « ma machine ») · rôle de `express.json()` ✅ (à formuler : texte → objet → rangé dans `req.body`).
- **Reste : refaire les requêtes dans Thunder Client.**

---

**Niveaux** : `.then` / `.catch` 🟢 · `return` après une réponse d'erreur 🟢 · corps absent + `?? {}` 🟢 (après deux corrections) · middleware d'erreur 🟡 (compris par l'observation, construit avec aide) · placement en bas de la liste 🟢 · `err.status` 🟡 · 4xx = la demande / 5xx = le serveur 🟢 · `next(err)` 🟡 lecture · `&` 🟡 · explorer un type 🟢 · `.d.ts` 🟡 · terminal vs F12 🟡 · `express.json()` 🟢.

**🆕 Notions ouvertes ce jour** : middleware d'erreur (`err, req, res, next`) · `err.status` / `err.stack` · `next(err)` · `console.error` · `fs.readFile` (lecture) · intersection `&` · interface déclarée en plusieurs fois · mot CRUD.

**✅ Dettes soldées** : corps absent (`POST` et `PATCH`) · réponses de l'API uniformisées.

**⚠️ Mes erreurs**
- **`Error & { status?: number }` et `console.error` glissés dans un exercice sans explication** → « attends, ça va trop vite ». Correctif : expliquer chaque symbole nouveau avant de le donner dans un squelette.

**🔄 Cycle de reprise** : middleware d'erreur → N+2 ≈ S186, puis N+5 ≈ S189 · `POST` complet, `DELETE` et `PATCH` → **N+2 = S185** · `req.params` / `req.query` / ordre des routes → **N+5 = S185** · Node vs navigateur → **N+5 = S185** · middleware bloquant → N+5 ≈ S186 · CRUD complet en page blanche sur une nouvelle ressource → dans quelques séances.

**🔄 Rotation** : **entrent** — secours `?? {}` (vide, jamais de fausses données) · corps absent (arrive à la route) vs JSON cassé (n'y arrive pas) · middleware d'erreur : 4 paramètres, tout en bas · `&` (types) vs `&&` (valeurs) · `err.` + `Ctrl+Espace` / `console.log(err)`. **Sortent** — `return` après une réponse d'erreur (tenu) · `express.json()` absent → `undefined`. **Restent** — terminal vs F12 (à surveiller) · `typeof` (corps) vs `Number.isNaN` (adresse) · 204 sans corps · `=== -1` · `undefined` dans un `PATCH` · adresse de la page vs de la requête · `Object.assign` vs spread · 400 vs 404 · `?cle=` / clé répétée · adresse fixe avant `:id` · `[...new Set(…)]` · `map` vs `forEach` · en-tête `Cookie` = texte · `HttpOnly` vs `Secure` · 201 vs 200 · `IntersectionObserver` · `onClick` → `'use client'` · `name` = clé du `FormData`.

**🗑️ Instructions à mettre à jour**
- `feuille-de-route-phase2-unique-S177.md`, étape 2 : critères validés sauf Thunder Client · middleware d'erreur vu · doc « Error handling » lue.

**⏭️ Prochaine étape — S185 (dimanche)**
1. Ouverture : énergie → demander l'état : derniers tests du middleware (`/plante` → 500, JSON cassé → 400 « Requête invalide ») · tests `POST` sans corps sur `verres` et `accessoires` · Node 26 + pnpm.
2. Révision éclair : `req.query` ou ordre des routes · Node vs navigateur · une notion ancienne.
3. **Thunder Client** : vérifier la doc avant installation, puis refaire le CRUD des montures avec → fin des critères de l'étape 2.
4. **N+2** : `DELETE` et `PATCH` sur `verres`, sans regarder `montures.ts` (attention à `id: length + 1`).
5. Ensuite, approfondissement Express (décision de Frédéric) : `.env`, CORS, puis pratique de difficulté croissante.
6. Nettoyage : routes `/plante` et `/lapin`.

### 🔧 Compléments à la feuille de route (S185, 27/12/2026)

La feuille de route S177 reste inchangée. Décisions de Frédéric qui la précisent :

- **Étape 2 (Express) : critères passés, pas ancrée.** Elle le sera quand un 2ᵉ CRUD complet, sur une nouvelle ressource et à distance du 1ᵉʳ, sortira en page blanche sans aide. Frédéric donne son ressenti à chaque étape.
- **Avant SQL** : `.env`, CORS, sécurité de base, CRUD en page blanche, cas plus durs (ressources liées, filtres combinés, middlewares enchaînés). Tests d'API et déploiement : avec le SaaS.
- **Étape 3, à ajouter** : en cours, `GROUP BY` et relations N-N ; en simple notion, index, transactions, problème N+1.
- **Sécurité, fil continu** : injection SQL (étape 3) · XSS, CSRF et droits d'accès (étape 4).
- **Architecture** : modélisation des données à l'étape 3, puis savoir expliquer chaque choix.
- **Outil** : REST Client (`requetes.http`) remplace Thunder Client, qui exige un compte.

## Session 185 — REST Client + critères de l'étape 2 + CRUD des verres sans modèle + middleware configurable + réorganisation du projet + `.env`

**Durée** : ~5h (dimanche 27 décembre, PC fixe). Énergie bonne. Arrêt : objectif de temps atteint.

**🎹 Raccourci** : `F2` proposé pour renommer un symbole dans tout le projet.

---

### Révision éclair (3 items, indépendants)

- **Prédire — `req.query` (N+5)** 🟢 : codes et contenus tous justes. Clé répétée encore écrite `{"a", "b"}` au lieu d'un **tableau** (3ᵉ fois).
- **Prédire — Node vs navigateur (N+5)** 🟢 / 🟡 : `document` absent de Node, terminal et 500 justes. Croyait le serveur arrêté → Express attrape l'erreur, il répond encore.
- **Écrire — Grid Tailwind (notion ancienne)** 🟢 : fonctionne (`flex` puis `md:grid`). `@md:` à peine retenu, reconnu après rappel.

### Outil de test

- Thunder Client écarté (compte obligatoire) → **REST Client** adopté, fichier `requetes.http` versionné.
- CRUD des montures rejoué, 4 prédictions sur 6 : `PATCH` → 200 et non 201 · JSON cassé → 400. **Critères de l'étape 2 passés.**

### Point sur la feuille de route

- Frédéric : « vu une fois et pas maîtrisé, ça ne compte pas comme validé » → étape 2 **comprise, pas ancrée**. Paragraphe « Compléments à la feuille de route » livré pour l'en-tête.
- Peur exprimée de ne pas trouver de travail et d'avoir choisi la mauvaise stack (Java / Angular à Tours) → à traiter en séance plan de candidature.

### CRUD des verres (sans ouvrir `montures.ts`)

- **`DELETE`** 🟢 : 1ʳᵉ version avec l'`id` dans le corps (son idée). Corrigés : `.end()` oublié (requête en attente) · `-1` non géré → `splice(-1, 1)` supprimait le dernier (**trouvé seul**) · 400 → 404. Compteur d'`id` hors de la route fait seul.
- **`PATCH`** 🟢 : **a extrait de lui-même la validation dans un middleware configurable** (`verifierCorps(format)`), réutilisé dans `montures.ts`.
- 🔴 → 🟡 **`req.query` utilisé au lieu de `req.body`**, plusieurs échanges nécessaires. Raisonnement logique après le `DELETE` (« tout passe par l'adresse »). Règle donnée : sur **quel** élément → `params` · **quelles données** → `body` · **comment** filtrer → `query`.
- 🟡 **Fonction qui renvoie une fonction** : jamais vu, débloqué par la forme longue (fonction nommée, puis renvoyée). « J'ai compris le fonctionnement », mais du mal avec le pourquoi.
- Exercice final (5 demandes à traduire en requêtes) 🟡 : ressource oubliée dans l'adresse (`/12` au lieu de `/clients/12`), filtre mis dans le chemin.

### Réorganisation d'`express-atelier` (sa demande)

- `routes/` · `middlewares/` (`verifierId`, `verifierCorps`, `gererErreurs`) · `brouillons/` · `types/`. `app.ts` ne fait plus qu'assembler. `typecheck` propre 🟢.
- Idée de regrouper des middlewares dans un tableau : bonne, prématurée (utile à l'étape 4).

### `.env` — ouvert 🟡

- « Très très vaguement clair » après le cours → débloqué par l'**observation** (`essai-env.ts` avec et sans `--env-file`, puis avec un autre nom de fichier) et la formule décortiquée morceau par morceau.
- `const port = Number(process.env.PORT) || 3000` : ligne donnée. Port 4000 observé ✅.
- « Je comprendrai peut-être mieux avec les bases de données. »

---

**Ressenti de Frédéric** : logique d'Express « bien rentrée », de mieux en mieux sur routes et `req` / `res` ; « la logique pure » demande plus de temps.

**Niveaux** : `req.query` 🟢 (clé répétée 🟡) · Node vs navigateur 🟢 · Grid 🟢 · `DELETE` 🟢 · `PATCH` 🟢 (avec aide sur le corps) · `params` / `query` / `body` 🟡 · middleware configurable 🟡 · `Record<string, string>` 🟢 · organisation d'un back-end 🟢 compris · `.env` / `--env-file` 🟡.

**🆕 Notions ouvertes ce jour** : REST Client et fichier `.http` · middleware configurable · organisation en `routes/` et `middlewares/` · variables d'environnement, `--env-file`, `.env.example` · options `-` et `--` · origine (domaine + port).

**✅ Dettes soldées** : critères de l'étape 2 (reste l'ancrage).

**⚠️ Mes erreurs**

**🔄 Cycle de reprise** : middleware d'erreur → N+2 = S186 · middleware bloquant → N+5 = S186 · ordre des routes → non joué, S186 · `params` / `query` / `body` → N+2 ≈ S187 · middleware configurable → N+2 ≈ S187 · `.env` → N+2 ≈ S187, puis avec la base · `DELETE` / `PATCH` → N+5 ≈ S188 · **`POST` et CRUD complet en page blanche** → prochaines séances.

**🔄 Rotation** : **entrent** — `params` (quel élément) / `body` (quelles données) / `query` (comment filtrer) · `PATCH` réussi → 200, création → 201 · `res.status()` seul n'envoie rien · `findIndex` → `-1` + `splice` · middleware donné tel quel vs fabriqué par un appel · `process.env` = texte ou `undefined` · codes HTTP (demande de Frédéric). **Restent** — terminal vs F12 · `typeof` (corps) vs `Number.isNaN` (adresse) · `?? {}` · clé répétée → tableau · `&` vs `&&` · en-tête `Cookie` = texte · `HttpOnly` vs `Secure` · `IntersectionObserver` · `onClick` → `'use client'` · `name` = clé du `FormData`.

**🗑️ Instructions à mettre à jour**
- §5 : REST Client (`humao.rest-client`) installé · structure d'`express-atelier`.

**⏭️ Prochaine étape — S186**
1. Ouverture : énergie → révision éclair (middleware d'erreur, ordre des routes, une notion ancienne).
2. ⚠️ **Sur le PC portable : créer `.env` à la main** (`PORT=3000`) avant `npm run dev`.
3. **CORS** : cours complet, avec une page front qui appelle l'API.
4. Puis **CRUD complet en page blanche** sur une nouvelle ressource.
5. Vérifier : `PORT` remis à 3000, `.env.example` créé, commit.
6. Pas urgent : Node 26 + mise à jour de pnpm sur les deux PC.

## Session 186 — Révision (middleware d'erreur, ordre, `Promise.all`) + CORS : origine, preflight, paquet `cors`

**Durée** : ~1h45, en deux fois (mardi). Énergie bonne. Arrêt volontaire, notion terminée.

**🎹 Raccourci** : non abordé.

**État confirmé par le code** : `.env` et `.env.example` présents, port 3000 ✅ · routes `/essai`, `/plante` et `/lapin` absentes d'`app.ts` ✅.

---

### Révision éclair (3 items, indépendants)

- **Prédire — middleware d'erreur (N+2)** 🟡 : 404 et 400 (corps absent) justes. Erreurs : `throw` prédit en 200 (« le serveur répond bien et envoie une `new Error` ») → 500 · JSON cassé prédit en 500 → 400. Repère donné : `new Error` fabrique / `throw` lance · **qui a tort ?** Passage ou non par le middleware : non précisé dans sa réponse.
- **Déboguer — `express.json()` placé après les routes** 🟢 : cause trouvée seul.
- **Écrire — `Promise.all` (notion ancienne)** 🔴 : structure et déstructuration justes, mais `Promise.all.fetch([...])`, `.ok` et `.json()` appelés **sur le tableau** des réponses. Pas compris après une première correction par indices → correction complète + types donnés (deux attentes = deux `Promise.all`). « Je n'étais pas loin. » Pas réécrit seul.

### CORS — ouvert 🟡 (compris par l'observation)

- Observé depuis `projet-vite-local` (`:5173`) vers `express-atelier` (`:3000`) : `GET` bloqué malgré le **200** → `Access-Control-Allow-Origin` posé à la main avec `res.set` → données reçues.
- 🟡 « Pourquoi la réponse a été refusée ? Que fait `res.set` ? » → débloqué par une image : Express = livreur, navigateur = **gardien**, en-tête = **étiquette** sur le colis. Image reprise juste par lui sur le cas `:9999` (étiquette fausse ≠ étiquette absente).
- Question de fond : API publiques (`*`) et bases de données (pas de navigateur, donc pas de CORS) → expliqué.
- **Preflight** (`OPTIONS`) : a remarqué seul que le 2ᵉ message d'erreur visait les en-têtes et plus l'origine. Ordre `OPTIONS` → `DELETE` prédit juste.
- **Paquet `cors`** installé et branché (source vérifiée : doc Express), `DELETE` depuis le front ✅. « La magie de `cors` » → forme longue donnée. Sa question « à quoi ça sert, si c'est une ligne à la place d'un paragraphe ? » était juste : utile surtout plus tard (plusieurs origines, nouveaux en-têtes).
- **Simulateur CORS** (artefact, 7 missions) : **5/7 le jour même**. Ratées : **1** (`GET` sans étiquette) et **5** (`DELETE` sans `Allow-Methods`). Format très apprécié.
- **Ressenti** : « très mystérieux dans son ensemble, je comprends un peu le principe mais je ne pense pas être capable de le ressortir seul ». Après le simulateur : demande d'autorisation comprise (précision donnée : elle part **avant** la vraie requête, pas avec).

### Au passage

- `ERR_CONNECTION_REFUSED` (API arrêtée) ≠ erreur CORS · deux serveurs = deux terminaux.
- 🟡 Terminal vs F12 : le `console.log` d'`app.ts` encore attendu dans le navigateur.
- Monture créée puis disparue : redémarrage du serveur (`node --watch`), prouvé par l'`id` revenu à 4.
- 5 erreurs TS sur une même ligne = une faute de frappe (`form` au lieu de `from`).

---

**Niveaux** : middleware d'erreur 🟡 · ordre des middlewares 🟢 · `Promise.all` 🔴 (à réécrire) · CORS : principe 🟡 / origine 🟢 compris / preflight 🟡 / paquet `cors` 🟡 · `res.set` 🟢 compris · terminal vs F12 🟡.

**🆕 Notions ouvertes ce jour** : origine (protocole + domaine + port) · CORS · `Access-Control-Allow-Origin` / `-Headers` / `-Methods` · preflight et méthode `OPTIONS` · `res.set` · paquet `cors` · type tuple `[Verre[], Monture[]]` (lecture).

**✅ Dettes soldées** : aucune.

**⚠️ Mes erreurs**

**🔄 Cycle de reprise** : CORS → missions 1 et 5 à froid en S187, puis N+2 ≈ S188 · middleware d'erreur → N+5 ≈ S189 · `Promise.all` → à réécrire en S187 ou S188 · `params` / `query` / `body`, middleware configurable, `.env` → **N+2 = S187** · middleware bloquant → N+5 **non joué**, à placer dans le CRUD en page blanche · `DELETE` / `PATCH` → N+5 ≈ S188.

**🔄 Rotation** : **entrent** — `Promise.all` (deux attentes, `.ok` sur chaque réponse) · `throw` vs `new Error` · 4xx / 5xx : qui a tort ? · CORS : bloqué au retour (`GET`) vs jamais parti (`OPTIONS` seul dans le terminal) · lire un message CORS et dire quel en-tête manque, dans quel fichier. **Sort** — `express.json()` avant les routes (tenu). **Restent** — terminal vs F12 · `params` / `body` / `query` · `typeof` (corps) vs `Number.isNaN` (adresse) · `?? {}` · clé répétée → tableau · `findIndex` → `-1` + `splice` · 200 vs 201 · `process.env` = texte ou `undefined` · codes et notions HTTP (demande de Frédéric) · en-tête `Cookie` = texte · `HttpOnly` vs `Secure` · `IntersectionObserver` · `onClick` → `'use client'` · `name` = clé du `FormData`.

**🗑️ Instructions à mettre à jour**
- §5 : paquet `cors` + `@types/cors` installés dans `express-atelier`.
- Compléments à la feuille de route (S185) : CORS vu, pas encore ancré.

**⏭️ Prochaine étape — S187**
1. Ouverture : énergie → simulateur CORS, missions 1 et 5 à froid avec d'autres réglages → révision éclair courte.
2. **CRUD complet en page blanche** sur une nouvelle ressource (dont un middleware bloquant).
3. Petite page React qui affiche et supprime les montures : CORS en usage réel.
4. Origine autorisée à sortir du code → `.env`.
5. Ensuite : sécurité de base, cas plus durs (ressources liées, filtres combinés, middlewares enchaînés), puis SQL.
6. Sur l'autre PC : `git pull` → `npm ci` (nouveau paquet `cors`) + `.env` à créer s'il manque.
7. Pas urgent : Node 26 + mise à jour de pnpm sur les deux PC.

## Session 187 — Révision (CORS, `params` / `body`, tri à deux critères) + CRUD complet en page blanche (`rendezvous`) + middleware bloquant `verifierDuree`

**Durée** : ~2h30, en deux fois (mercredi 30 décembre). Énergie bonne. Arrêt : fin du temps disponible.

**🎹 Raccourci** : non abordé.

---

### Révision éclair (3 items, indépendants)

- **Prédire — CORS (`GET` sans en-tête, `PATCH` sans `Allow-Methods`)** 🟢 / 🟡 : `GET` juste (la route s'exécute, lecture refusée). `PATCH` : route non exécutée et méthode manquante justes, mais `OPTIONS` non cité dans le terminal, et `Allow-Headers` cru absent alors qu'il était posé.
- **Déboguer — route `PATCH` (3 erreurs)** 🟡 : 404 et `req.query.id` → `req.params.id` justes. Non trouvés : les données se lisent dans `req.body`, et 200 au lieu de 201. A proposé `Object.assign(clients, client)` : `find` renvoie l'objet du tableau, pas une copie.
- **Écrire — tri à deux critères (`toSorted` + `localeCompare`)** 🔴 → 🟢 compris : première ligne juste, puis `.sort()` appelé sur le résultat de `localeCompare` (un nombre). Réponse demandée et donnée. Débloqué par la forme longue `if` / `else` et deux cas suivis pas à pas. A demandé seul si un seul tri suffisait et si un 3ᵉ critère était possible. **Pas réécrit seul.**

### CRUD `rendezvous` — page blanche

- 🟢 Sorti sans modèle : routeur, 5 routes, codes de statut, `return` après chaque erreur dans les routes, `findIndex`, compteur d'`id` hors des routes, réutilisation de `verifierId` et `verifierCorps`.
- 🟡 Rendu **sans test**, relu seulement. Bug invisible à la relecture : `":id"` sans `/` dans le `PATCH` → 404 d'Express. Trouvé seul après indication du test concerné.
- 🟡 Filtre sans résultat : renvoyait toute la liste au lieu de `[]` (hésitation sur le comportement attendu). Corrigé.
- 🟡 Réponse `{ rdv }` au lieu de la donnée directe. Corrigé.
- 🟡 Consigne lue trop vite : `verifierDuree` oublié dans le premier rendu.

### REST Client : « erreur alors que non »

- Une **ligne vide entre `POST` et `Content-Type`** → l'en-tête part dans le corps, `req.body` vaut `undefined`, 400 justifiée. La ligne vide sépare les en-têtes du corps. L'outil est fiable.

### Middleware `verifierDuree` (N+5 du middleware bloquant)

- 🟢 Limites 10 et 60 incluses, durée absente acceptée (utile au `PATCH`).
- 🔴 **`return` oublié après la 400** : rechute, alors que la règle est tenue dans les routes. Correction donnée.
- Ordre donné : après `verifierCorps`, sinon une requête sans corps fait planter `body.duree` (500).

### Champ manquant au `POST`

- `verifierCorps` boucle sur les données **envoyées** : bon pour un `PATCH`, mais laisse passer un champ absent au `POST`.
- 🟢 **Solution trouvée seul** : comparer le nombre de champs reçus. Retouche proposée : `Object.keys(FORMAT_RDV).length` au lieu de `3` en dur. Alternative montrée : boucler sur le **format**, ce qui permet de nommer le champ manquant.

---

**Niveaux** : CORS 🟡 (principe 🟢, preflight 🟡) · `params` / `query` / `body` 🟡 (juste dans son CRUD, hésitant en débogage) · 200 vs 201 🟡 en lecture / 🟢 dans son code · tri à plusieurs critères 🟡 (compris, à réécrire) · CRUD en page blanche 🟢 structure / 🟡 détails · middleware bloquant 🟡 (`return`) · ordre des middlewares 🟡 (expliqué) · validation `POST` vs `PATCH` 🟢 compris · format d'une requête `.http` 🟢.

**🆕 Notions ouvertes ce jour** : tri à plus de deux critères · ligne vide entre en-têtes et corps · champ manquant (boucler sur le format) vs champ envoyé (boucler sur le corps).

**✅ Dettes soldées** : CRUD complet en page blanche **fait** (avec corrections). Ancrage de l'étape 2 : à juger avec Frédéric en ouverture.

**⚠️ Mes erreurs**

**🔄 Cycle de reprise** : CORS → N+2 ≈ S188 · `Promise.all` → **non joué**, à réécrire en S188 · `.env` → N+2 **non joué**, S188 · middleware configurable → réutilisé, pas réécrit : à écrire seul · `params` / `query` / `body` → recroiser · tri à deux critères → N+2 ≈ S189, sur d'autres données · `DELETE` / `PATCH` → N+5 joué dans le CRUD · middleware d'erreur → N+5 ≈ S189 · middleware bloquant → recroiser (`return`).

**🔄 Rotation** : **entrent** — `return` après un refus **dans un middleware** (rechute) · `localeCompare` renvoie un nombre · tri à plusieurs critères · filtre sans résultat → `[]` · `OPTIONS` seul dans le terminal quand le preflight est refusé · `/` au début du chemin d'une route. **Restent** — `Promise.all` · `throw` vs `new Error` · 4xx / 5xx : qui a tort ? · lire un message CORS · terminal vs F12 · `params` / `body` / `query` · `typeof` (corps) vs `Number.isNaN` (adresse) · clé répétée → tableau · 200 vs 201 · `process.env` = texte ou `undefined` · notions HTTP (demande de Frédéric) · en-tête `Cookie` = texte · `HttpOnly` vs `Secure` · `IntersectionObserver` · `onClick` → `'use client'` · `name` = clé du `FormData`.

**⏭️ Prochaine étape — S188**
1. Ouverture : énergie → **rejouer les 8 tests de `rendezvous` d'une traite** (non confirmés), dont 90 minutes → 400 **et** absent de la liste.
2. Révision éclair : `Promise.all` à réécrire · `.env` · CORS (preflight).
3. **Petite page React** qui affiche et supprime les montures : CORS en usage réel.
4. Origine autorisée à sortir du code → `.env`.
5. Ensuite : sécurité de base, cas plus durs (ressources liées, filtres combinés, middlewares enchaînés), puis SQL.
6. Pas urgent : Node 26 + mise à jour de pnpm sur les deux PC.

## Session 188 — Validation de `rendezvous` + révision (`Promise.all`, `.env`, CORS) + page React branchée sur l'API

**Durée** : ~2h10 (jeudi 31 décembre). Énergie bonne. Arrêt : fin du temps disponible.

**🎹 Raccourci** : non abordé.

---

### Ouverture

- **8 tests de `rendezvous`** ✅ : CRUD en page blanche validé.
- **Écrire — `Promise.all`** 🟢 : juste, `.ok` testé sur chaque réponse (`await` en trop dans un `console.log`).
- **Prédire — CORS (`PATCH` sans `Allow-Headers`)** 🟢 : `OPTIONS` seul, donnée inchangée, bon en-tête trouvé. Syntaxe de `res.set` approximative.
- **Prédire — `.env`** 🟡 : a déduit seul que tout y est du texte. Clé absente prédite en erreur (→ `undefined`). Avec / sans `--env-file` : « aucune idée » → cours refait (`process.env` existe toujours, le fichier n'est lu que si on le demande). Observation proposée, **non confirmée**.

### Page React ↔ API (`ExerciceExpressApi`, `projet-vite-local`)

- **Chargement** 🟢 : `useReducer` + union d'actions choisis seul, `res.ok`, `return` anticipés (coup d'œil à un ancien code). 4 tests ✅.
- **Suppression** 🟡 → 🟢 : 1ʳᵉ version avec `deleteID` + second `useEffect`, ligne retirée avant la réponse du serveur, `res.ok` non testé. Cause : **croyait qu'un `fetch` impose un `useEffect`**. Règle donnée : au montage → effet / geste de l'utilisateur → fonction appelée par l'événement.
- Corrigé seul. Initiative : `id` en erreur gardé dans le state pour afficher le message sur la ligne concernée. Tests de cette version : **non confirmés**.
- Retouches signalées : `if (res.ok)` après le `throw` et `console.log(res)` à retirer · `{ id }` au lieu de `{ id: id }` · formatage Prettier à vérifier.

---

**Niveaux** : `Promise.all` 🟢 · CORS 🟢 principe et preflight / 🟡 syntaxe · `.env` et `--env-file` 🟡 · `fetch` au montage 🟢 · `fetch` sur événement 🟢 compris (à recroiser).

**🆕 Notions ouvertes ce jour** : attendre la confirmation du serveur avant de modifier l'écran · TanStack Query (de nom) · désactiver un bouton pendant une requête (mentionné, pas pratiqué).

**✅ Dettes soldées** : CRUD `rendezvous` testé · `Promise.all` réécrit seul · CORS en usage réel depuis une page React.

**⚠️ Mes erreurs**
- **Ouverture trop chargée** (8 tests + 3 items, plus de 30 min). Correctif : règle ci-dessous.

**📌 Décisions de Frédéric**
- **Ouverture : 15/20 min maximum, 2 items courts.**(une nouvelle + une ancienne notion)
- **Entrées de `progression.md` plus courtes**, selon la trame des instructions.

**🔄 Cycle de reprise** : `.env` → S189, par la pratique · CORS → N+5 ≈ S191 · tri à deux critères → N+2 ≈ S189 · middleware d'erreur → N+5 ≈ S189 · `fetch` sur événement → N+2 ≈ S190 · middleware configurable → à écrire seul · `params` / `query` / `body` et middleware bloquant (`return`) → recroiser.

**🔄 Rotation** : **entrent** — `fetch` : effet (montage) ou fonction (événement) ? · `fetch` ne lève pas d'erreur sur une 404 / 500 · clé absente de `process.env` → `undefined`. **Sortent** — `Promise.all` · `OPTIONS` seul dans le terminal. **Restent** — `return` après un refus dans un middleware · `localeCompare` renvoie un nombre · tri à plusieurs critères · filtre sans résultat → `[]` · `/` au début du chemin d'une route · `throw` vs `new Error` · 4xx / 5xx : qui a tort ? · lire un message CORS · terminal vs F12 · `params` / `body` / `query` · `typeof` (corps) vs `Number.isNaN` (adresse) · clé répétée → tableau · 200 vs 201 · `process.env` = texte ou `undefined` · notions HTTP (demande de Frédéric) · en-tête `Cookie` = texte · `HttpOnly` vs `Secure` · `IntersectionObserver` · `onClick` → `'use client'` · `name` = clé du `FormData`.

**🗑️ Instructions à mettre à jour**
- §6.1 : révision éclair = 2 items, ouverture de 15 min maximum.

**⏭️ Prochaine étape — S189**
1. Ouverture (15 min) : tri à deux critères sur d'autres données · middleware d'erreur.
2. **Origine autorisée dans le `.env`** (`ORIGINE_FRONT`, refus de démarrer si elle manque) : consigne déjà donnée, non lue.
3. **Demander à Frédéric si Express lui paraît ancré** (posé en S188, sans réponse) : décide de la dose de pratique avant SQL.
4. Ensuite : sécurité de base, cas plus durs (ressources liées, filtres combinés, middlewares enchaînés), puis SQL.
5. Pas urgent : Node 26 + mise à jour de pnpm sur les deux PC.