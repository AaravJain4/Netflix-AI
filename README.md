# Movy AI

A movie discovery app built with **React**, **Redux Toolkit**, **Tailwind CSS**, **Firebase Auth**, **TMDB** and **Google AI Studio (Gemini)**.

Browse now-playing, popular, top-rated and upcoming movies, or ask the AI search for five recommendations based on a mood or genre.

## Features

- Email/password sign up and sign in with Firebase Auth
- Cinematic hero trailer, movie rows and hover previews
- AI-powered recommendations (Google AI Studio + TMDB via a server-side function), with English, Hindi and Spanish UI strings
- Responsive layout and a modern dark theme
- Helpful error states instead of silent failures

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
# Copy the template and fill in your keys
cp .env.example .env      # Windows PowerShell: Copy-Item .env.example .env

# 3. Start the web app and local AI API server together
npm start
```

Open [http://localhost:3000](http://localhost:3000). `npm start` runs the React dev server on port 3000 and a local API server on port 5001; CRA proxies `/api/ai-search` to it.

### Environment variables

Put environment variables in a **`.env` file at the project root**, not inside `src/`. Only variables prefixed with `REACT_APP_` are exposed to the browser — secret keys must **never** use that prefix.

| Variable | Required | Description |
| --- | --- | --- |
| `REACT_APP_FIREBASE_API_KEY` | Yes | Firebase web app API key |
| `REACT_APP_FIREBASE_AUTH_DOMAIN` | Yes | Firebase auth domain |
| `REACT_APP_FIREBASE_PROJECT_ID` | Yes | Firebase project ID |
| `REACT_APP_FIREBASE_STORAGE_BUCKET` | Yes | Firebase storage bucket |
| `REACT_APP_FIREBASE_MESSAGING_SENDER_ID` | Yes | Firebase messaging sender ID |
| `REACT_APP_FIREBASE_APP_ID` | Yes | Firebase app ID |
| `REACT_APP_FIREBASE_MEASUREMENT_ID` | No | Firebase Analytics ID |
| `TMDB_READ_TOKEN` | Yes | Server-only TMDB API read access token |
| `GEMINI_API_KEY` | No | Server-only Google AI Studio (Gemini) key. Without it, AI search shows a helpful message |
| `GEMINI_MODEL` | No | Server-only Gemini model, defaults to `gemini-3.1-flash-lite` |

``.env` is gitignored. Never commit real secrets, and never prefix `TMDB_READ_TOKEN` or `GEMINI_API_KEY` with `REACT_APP_` — that would bake them into the browser bundle.

All TMDB and AI requests go through backend endpoints (`/api/tmdb` and `/api/ai-search`): `netlify/functions/tmdb.js` and `netlify/functions/ai-search.js` in production, `server/dev-server.js` locally. Both endpoints require a valid Firebase ID token (`Authorization: Bearer <token>`) and verify it with Firebase, so anonymous callers can't consume your TMDB or Gemini quota. Both functions reuse `REACT_APP_FIREBASE_API_KEY` for that verification (optionally set a server-only `FIREBASE_API_KEY` override). Keys and model names never reach the browser or end users.

## Available scripts

| Command | Description |
| --- | --- |
| `npm start` | Run the React app and local AI API together in development mode |
| `npm run build` | Create an optimized production build in `build/` |
| `npm test` | Run the test runner |
| `npm run eject` | Eject from Create React App (one-way) |

## Tech stack

- React 18 + Create React App
- Redux Toolkit + React Redux
- React Router
- Tailwind CSS 3
- Firebase Authentication
- TMDB API
- Google AI Studio (Gemini API)

## Deploying to Netlify

The repo includes a `netlify.toml` that configures:

- build command `npm run build`, publish directory `build`
- the `netlify/functions/ai-search.js` and `netlify/functions/tmdb.js` serverless functions, reachable at `/api/ai-search` and `/api/tmdb`
- a SPA rewrite so `/browse` works on refresh/direct links
- `SECRETS_SCAN_OMIT_KEYS` for the intentionally public client-side config

Add the environment variables from the table above in **Site configuration → Environment variables**, including `TMDB_READ_TOKEN` and `GEMINI_API_KEY` so movies and AI search work for end users without them entering anything. Both are used only by the serverless functions at runtime, not during the client build. If you previously used `REACT_APP_TMDB_API_READ_TOKEN`, replace it with `TMDB_READ_TOKEN`.

### About Netlify's secrets scan

Netlify flags any environment variable value that appears in the repo or build output. For this app, the following are **not secrets** and are safe to omit from the scan:

- `REACT_APP_FIREBASE_*` — Firebase web config is public by design
- `GEMINI_MODEL` — a public model name, not a credential

These are already listed in `netlify.toml` under `SECRETS_SCAN_OMIT_KEYS`. If you prefer, you can set the same variables in the Netlify UI instead. `GEMINI_API_KEY` and `TMDB_READ_TOKEN` are deliberately not listed because they are never shipped to the browser.

## Deploying to Firebase Hosting

```bash
npm run build
npx firebase-tools deploy
```

The `build/` output is already configured in `firebase.json`. Note that Firebase Hosting only serves static files, so the `/api/ai-search` and `/api/tmdb` endpoints won't exist there unless you also deploy the handlers as Firebase Cloud Functions (or another backend). Netlify deploys both the app and the API functions out of the box.
