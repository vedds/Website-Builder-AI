# Genweb.ai

Genweb.ai is a full-stack AI website builder. The React/Vite client is in
`client`; the Express API is in `server`. The API uses MongoDB, Firebase
Google sign-in, OpenRouter for website generation, and Stripe for billing.

## Run locally

Requirements: Node.js 20.19+ (or 22.12+) and npm.

1. Configure `server/.env` with the server variables listed below.
2. `client/.env.local` should contain `VITE_FIREBASE_API_KEY` from your Firebase
   web app. This checkout also sets `VITE_API_URL=http://localhost:8000` there
   to match the `PORT` in its existing server environment. If you change the
   API port, update `VITE_API_URL` to match. Without this file, the client
   defaults to `http://localhost:5000`.
3. In one PowerShell terminal:

   ```powershell
   cd .\server
   npm install
   npm run dev
   ```

4. In a second PowerShell terminal:

   ```powershell
   cd .\client
   npm install
   npm run dev
   ```

5. Open the Vite URL printed in the client terminal (normally
   `http://localhost:5173`).

## Environment variables

Set these only in the backend host's secret environment settings in production.
Do not expose backend secrets through client-side `VITE_` variables.

| Variable | Used by | Purpose |
| --- | --- | --- |
| `PORT` | Server | API port; defaults to `5000` |
| `MONGODB_URL` | Server | MongoDB connection string |
| `JWT_SECRET` | Server | Secret used to sign login tokens |
| `OPENROUTER_API_KEY` | Server | OpenRouter API key |
| `FRONTEND_URL` | Server | Exact deployed client origin; also used in Stripe return URLs |
| `STRIPE_SECRET_KEY` | Server | Stripe secret API key |
| `STRIPE_WEBHOOK_SECRET` | Server | Signing secret for `/api/stripe/webhook` |
| `COOKIE_SAME_SITE` | Server | Optional cookie policy: `lax` for same-site domains, `none` for cross-site HTTPS |
| `VITE_API_URL` | Client | Public base URL of the deployed API |
| `VITE_FIREBASE_API_KEY` | Client | Firebase web app API key |

For Google sign-in, enable the Google provider in Firebase Authentication and
add the local and deployed client domains to Firebase's authorized domains.
The Firebase project configuration in `client/src/firebase.js` must belong to
a project you control.

## Build and checks

From `client`:

```powershell
npm run build
npm run lint
```

## Deployment outline

One possible split deployment is Vercel for `client`, Render for `server`, and
MongoDB Atlas for the database.

- **Vercel:** set the project root to `client`, build command to `npm run build`,
  output directory to `dist`, and configure `VITE_API_URL` and
  `VITE_FIREBASE_API_KEY`. Configure an SPA fallback for React Router routes.
- **Render:** set the service root to `server`, build command to `npm install`,
  and start command to `npm start`. Add the server environment variables above.
- **MongoDB Atlas:** create a database user and connection string, then allow
  network access from the API host.
- **Firebase:** authorize the deployed client domain.
- **Stripe:** configure the production webhook at
  `https://YOUR-API-DOMAIN/api/stripe/webhook` and set its signing secret on
  the API host. Verify the complete checkout/webhook flow with test mode first.

Use HTTPS in production. For split hosting, cookies may be restricted by
browsers when the frontend and API are on different sites; using a custom
frontend domain and an API subdomain under that same domain is preferable.
If the domains are cross-site, configure `COOKIE_SAME_SITE=none` and keep
HTTPS enabled.

After deployment, test sign-in, generation, editing, publishing, page refreshes,
checkout/webhook handling, and logout. Review both browser and server logs.
