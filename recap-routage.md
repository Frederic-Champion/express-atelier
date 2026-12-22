# Express 5 — Notions croisées dans le tutoriel « Routage »

_Séance 180 · 20 décembre 2026 · doc officielle expressjs.com (Routage de base + Tutoriel → Routage)_

---

## 1. Définir une route

| Notion                        | Ce que c'est                                                                                | Exemple                                     |
| ----------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `app.METHOD(CHEMIN, HANDLER)` | Une route = une méthode HTTP + un chemin + la fonction exécutée                             | `app.get('/montures', (req, res) => { … })` |
| Méthodes de route             | `get`, `post`, `put`, `patch`, `delete`… une par méthode HTTP                               | `app.delete('/user', …)`                    |
| `app.all(CHEMIN, …)`          | Une route qui répond à **toutes les méthodes**, sur un chemin **exact**                     | `app.all('/secret', …)`                     |
| Handler                       | La fonction `(req, res) => {}` appelée quand la route correspond                            | `(req, res) => { res.send('ok') }`          |
| Handler dans une `const`      | On l'écrit à part et on passe son **nom**, sans parenthèses (comme `onClick={handleClick}`) | `app.get('/x', sendParams)`                 |

## 2. L'ordre : Express parcourt une liste

| Notion                    | Ce que c'est                                                                                 | Exemple                                   |
| ------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Liste des routes          | Express range les routes **dans l'ordre du fichier** et les parcourt **de haut en bas**      | —                                         |
| Première correspondance   | Il s'arrête sur la **première** route qui correspond (méthode + chemin)                      | deux `app.get('/')` → seule la 1ʳᵉ répond |
| 404 automatique           | Aucune route ne correspond → Express répond 404 tout seul                                    | `Cannot GET /lunettes` · `Cannot PUT /`   |
| Une requête = une réponse | Répondre deux fois provoque une erreur                                                       | `ERR_HTTP_HEADERS_SENT`                   |
| Requête suspendue         | Une route qui ne répond pas et n'appelle pas `next()` laisse le client attendre indéfiniment | —                                         |

## 3. Paramètres de route (`req.params`)

| Notion                                      | Ce que c'est                                                                                       | Exemple                                             |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `:nom`                                      | Case vide dans le chemin, attrape **un** morceau (entre deux `/`)                                  | `'/montures/:id'`                                   |
| `req.params`                                | Objet rempli par Express : clé = nom après `:`                                                     | `/montures/2` → `{ id: '2' }`                       |
| Toujours des chaînes                        | Une adresse est du texte → convertir **à l'entrée**                                                | `const id = Number(req.params.id)`                  |
| Plusieurs paramètres                        | Autant de cases que nécessaire                                                                     | `'/users/:userId/books/:bookId'`                    |
| `*nom` (joker)                              | Attrape **tout le reste** du chemin, en **tableau**                                                | `/files/images/logo.png` → `['images', 'logo.png']` |
| Segments optionnels, expressions régulières | Formes avancées de chemins                                                                         | _(survol, rare dans une API)_                       |
| Équivalents                                 | React Router `:id` + `useParams()` · Next.js `[id]` + prop `params` · Express `:id` + `req.params` | —                                                   |

## 4. TypeScript et les routes

| Notion                                | Ce que c'est                                                                              | Exemple                                       |
| ------------------------------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------- |
| `Request`, `Response`, `NextFunction` | Les types de `req`, `res` et `next`, importés d'`express`                                 | `import { type Request } from 'express'`      |
| `Request<{ … }>`                      | 1ᵉʳ tiroir du générique = forme de `req.params`                                           | `Request<{ userId: string }>`                 |
| Déduction automatique                 | Handler écrit **dans** `app.get(…)` sans annotation → TS déduit les clés depuis le chemin | —                                             |
| Handler écrit à part                  | TS ne voit plus le chemin → on remplit le tiroir soi-même                                 | `const f = (req: Request<{ id: string }>, …)` |

## 5. Plusieurs fonctions pour une route

| Notion               | Ce que c'est                                                                                                                   | Exemple                                 |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| Plusieurs handlers   | Une route peut recevoir plusieurs fonctions, exécutées dans l'ordre                                                            | `app.get('/x', fn1, fn2)`               |
| Tableaux de handlers | Les fonctions peuvent être groupées en tableaux, mélangées ou non ; Express aplatit tout                                       | `app.get('/x', [cb0, cb1], fn3)`        |
| `next()`             | Passe la main à la **fonction suivante**                                                                                       | `console.log('…'); next();`             |
| `next('route')`      | Saute les fonctions restantes, cherche la **route suivante** qui correspond. Rien ne change dans l'adresse, pas de redirection | `if (id === '0') return next('route');` |
| `next(autre valeur)` | Toute autre valeur = une **erreur** → gestionnaire d'erreurs                                                                   | _(chapitre « Gestion des erreurs »)_    |
| Middleware (aperçu)  | Fonction entre l'arrivée de la requête et la réponse : `(req, res, next)`, elle répond ou passe la main                        | `cb0`, `cb1`, `timeLog`                 |

## 6. Méthodes de réponse (`res`)

| Méthode                             | Rôle                                            | Pour une API JSON              |
| ----------------------------------- | ----------------------------------------------- | ------------------------------ |
| `res.json()`                        | Envoie du JSON                                  | ✅ indispensable               |
| `res.send()`                        | Envoie du texte (un objet est converti en JSON) | ✅                             |
| `res.status()`                      | Note le code **sans rien envoyer** → se combine | ✅ `res.status(404).json({…})` |
| `res.sendStatus()`                  | Envoie seulement un code                        | ✅ ex. `204` après suppression |
| `res.redirect()`                    | Redirection 3xx + `Location`                    | 🟡 à reconnaître               |
| `res.end()`                         | Termine la réponse sans rien ajouter            | 🟡                             |
| `res.sendFile()` / `res.download()` | Envoie un fichier                               | 🟡 de nom                      |
| `res.render()`                      | Remplit un modèle (Jade/Pug)                    | ❌ pages HTML                  |
| `res.jsonp()`                       | Ancienne astuce entre domaines                  | ❌ legacy (remplacé par CORS)  |

## 7. `app.route()`

| Notion              | Ce que c'est                                                                           | Exemple                                    |
| ------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------ |
| `app.route(CHEMIN)` | Chemin écrit **une fois**, une fonction par méthode (comme un `switch` sur la méthode) | `app.route('/book').get(…).post(…).put(…)` |
| Enchaînement        | Chaque méthode renvoie l'objet route → la suivante s'y applique                        | même principe que `res.status(404).json()` |
| Méthode non prévue  | Aucun cas ne correspond → 404 automatique                                              | `Cannot DELETE /book`                      |

## 8. `express.Router` et `app.use`

| Notion                      | Ce que c'est                                                                                    | Exemple                                                        |
| --------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `express.Router()`          | Mini-application avec **sa propre liste** de routes, dans son propre fichier                    | `const birds = express.Router()`                               |
| Routes relatives            | Dans le routeur, les chemins ne contiennent pas le préfixe                                      | `birds.get('/about', …)`                                       |
| `routeur.use(fn)`           | Middleware exécuté pour **toute** requête qui entre dans le routeur                             | `birds.use(timeLog)`                                           |
| `export default`            | Exporte **n'importe quelle valeur** ; c'est l'**importateur qui choisit le nom**                | `export default birds;` → `import oiseaux from './birds.ts'`   |
| `app.use(PRÉFIXE, routeur)` | **Monte** le routeur : attrape tout ce qui **commence par** le préfixe, retire le préfixe       | `app.use('/birds', birds)` → `/birds/about` arrive en `/about` |
| `app.use(fn)` sans chemin   | S'applique à **toutes** les requêtes                                                            | `app.use(express.json())` _(prochain chapitre)_                |
| `app.use` vs `app.all`      | `all` = chemin **exact**, une route · `use` = **préfixe**, brancher un middleware ou un routeur | `/birds/about` : `use` ✅ · `all` ❌                           |
| Intérêt                     | Un thème = un fichier ; `app.ts` ne fait qu'accrocher                                           | `app.use('/montures', routesMontures)`                         |
| Équivalents                 | Routes imbriquées de React Router · dossiers de Next.js                                         | —                                                              |

---

## Aussi vu aujourd'hui (hors page Routage)

| Notion                       | Ce que c'est                                                                                                          | Exemple                                                |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `req.query`                  | Objet des options après le `?` ; toujours un objet (vide si rien) ; clé absente → `undefined` ; clé répétée → tableau | `?prixMax=150` → `{ prixMax: '150' }`                  |
| Type de `req.query.x`        | `string \| ParsedQs \| (string \| ParsedQs)[] \| undefined` → narrowing obligatoire                                   | `if (typeof prixMax !== 'string') { … }`               |
| `params` vs `query`          | `params` = quelle fiche · `query` = quelles options                                                                   | `/montures/2` · `/montures?prixMax=150`                |
| 404 « métier »               | La route correspond mais la donnée n'existe pas → c'est **ton code** qui renvoie 404                                  | `if (!monture) { res.status(404).json({…}); return; }` |
| 404 ou 400                   | Bien formé mais absent → 404 · mal formé (`abc`) → 400                                                                | _(validation à l'étape 4)_                             |
| `NaN`                        | Une valeur, pas une erreur ; égal à rien, même pas à lui-même                                                         | `Number('abc')` → `NaN`                                |
| Import relatif en `nodenext` | Node ne devine pas l'extension : l'écrire                                                                             | `import birds from './birds.ts'`                       |
| Fetch dans la console        | Tester POST / PUT / DELETE sans outil, depuis la page de son serveur                                                  | `await fetch('/user', { method: 'PUT' })`              |
| `res.status` vs `res.text()` | Propriété déjà là (enveloppe) vs méthode qui lit le corps → promesse → `await`                                        | `console.log(res.status, await res.text())`            |
| CSP sur la page 404          | La page d'erreur d'Express interdit à la page de faire des requêtes → tester depuis une vraie page                    | `Content-Security-Policy: default-src 'none'`          |
| Lire une pile d'erreur       | Chercher la première ligne qui pointe vers **son** fichier                                                            | `src/app.ts:43:7`                                      |
