# Laser Cutting Starter

Point de départ pour participer au **Laser Cutting Kata**.  
Ce script poll la liste des commandes disponibles et les affiche dans la console.

## Prérequis

- [Node.js](https://nodejs.org) >= 22 (testé avec Node 24)
- npm (inclus avec Node)

## Installation

```bash
npm install
cp .env.example .env
```

Ouvre `.env` et renseigne :

| Variable   | Description |
|------------|-------------|
| `BASE_URL` | URL du serveur de jeu (fournie par l'organisateur) |
| `TOKEN`    | Ton token de franchisé — obtenu en appelant `POST /franchisees` ou via l'UI `/player` |

Pour obtenir un token via curl :

```bash
curl -X POST $BASE_URL/franchisees \
  -H "Content-Type: application/json" \
  -d '{"id": "mon-equipe", "name": "Mon Équipe"}'
# → { "token": "...", "franchisee": { ... } }
```

## Lancer

```bash
npm run dev    # hot reload — relance automatiquement à chaque modification
npm start      # one-shot
```

## Explorer l'API

- **Swagger UI interactif** : `$BASE_URL/docs`
- **Spec OpenAPI brute** : `$BASE_URL/openapi.yaml`

## Aller plus loin : client TypeScript typé

Génère un client HTTP entièrement typé à partir de la spec OpenAPI :

### Option A — `openapi-typescript` (types uniquement, léger)

```bash
npx openapi-typescript $BASE_URL/openapi.yaml -o src/api.d.ts
```

→ [Documentation openapi-typescript](https://openapi-ts.dev/)

### Option B — `openapi-generator-cli` (client complet avec fetch)

```bash
npx @openapitools/openapi-generator-cli generate \
  -i $BASE_URL/openapi.yaml \
  -g typescript-fetch \
  -o src/generated
```

→ [Documentation openapi-generator](https://openapi-generator.tech/docs/generators/typescript-fetch)

## Prochaines étapes suggérées

1. **Clamer une commande** — `POST /orders/{id}/claim`
2. **Calculer un placement** — positionner chaque pièce sur le support (`x`, `y`, `flipped`)
3. **Soumettre le plan** — `POST /orders/{id}/cutting-plan`
4. **Écouter les résultats en temps réel** — `GET /stream/orders` (SSE)

## Licence

[WTFPL](LICENSE) — faites-en ce que vous voulez.
