# Netflix-AI

A Netflix-style movie browser built with **React**, **Redux Toolkit**, **Tailwind CSS**, **Firebase Auth**, **TMDB** and **OpenAI**.

Browse now-playing, popular, top-rated and upcoming movies, or ask the AI search for five recommendations based on a mood or genre.

## Features

- Email/password sign up and sign in with Firebase Auth
- Netflix-style hero trailer, movie rows and hover previews
- AI-powered recommendations (OpenAI + TMDB), with English, Hindi and Spanish UI strings
- Responsive layout and a modern dark theme
- Helpful error states instead of silent failures

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
# Copy the template and fill in your keys
cp .env.example .env      # Windows PowerShell: Copy-Item .env.example .env

# 3. Start the dev server
npm start
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

All variables must be prefixed with `REACT_APP_` (Create React App only exposes those to the browser). Put them in a **`.env` file at the project root**, not inside `src/`.

| Variable | Required | Description |
| --- | --- | --- |
| `REACT_APP_FIREBASE_API_KEY` | Yes | Firebase web app API key |
| `REACT_APP_FIREBASE_AUTH_DOMAIN` | Yes | Firebase auth domain |
| `REACT_APP_FIREBASE_PROJECT_ID` | Yes | Firebase project ID |
| `REACT_APP_FIREBASE_STORAGE_BUCKET` | Yes | Firebase storage bucket |
| `REACT_APP_FIREBASE_MESSAGING_SENDER_ID` | Yes | Firebase messaging sender ID |
| `REACT_APP_FIREBASE_APP_ID` | Yes | Firebase app ID |
| `REACT_APP_FIREBASE_MEASUREMENT_ID` | No | Firebase Analytics ID |
| `REACT_APP_TMDB_API_READ_TOKEN` | Yes | TMDB API read access token |
| `REACT_APP_OPENAI_API_KEY` | No | OpenAI key. Without it, AI search shows a helpful message |
| `REACT_APP_OPENAI_MODEL` | No | OpenAI model, defaults to `gpt-4o-mini` |

`.env` is gitignored. Never commit real secrets.

> **Note:** this is a client-only demo, so the OpenAI key is visible in the browser bundle. For anything public/production, proxy OpenAI calls through a small backend instead of calling it directly from the client.

## Available scripts

| Command | Description |
| --- | --- |
| `npm start` | Run the app in development mode |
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
- OpenAI API

## Deploying to Netlify

The repo includes a `netlify.toml` that configures:

- build command `npm run build`, publish directory `build`
- a SPA rewrite so `/browse` works on refresh/direct links
- `SECRETS_SCAN_OMIT_KEYS` for the intentionally public client-side config

Add the environment variables from the table above in **Site configuration → Environment variables**. Do **not** add `REACT_APP_OPENAI_API_KEY` on Netlify unless you move AI calls to a server function — CRA bakes it into the public JS bundle.

### About Netlify's secrets scan

Netlify flags any environment variable value that appears in the repo or build output. For this app, the following are **not secrets** and are safe to omit from the scan:

- `REACT_APP_FIREBASE_*` — Firebase web config is public by design
- `REACT_APP_TMDB_API_READ_TOKEN` — sent to the browser to query TMDB
- `REACT_APP_OPENAI_MODEL` — e.g. `gpt-4o-mini`

These are already listed in `netlify.toml` under `SECRETS_SCAN_OMIT_KEYS`. If you prefer, you can set the same variable in the Netlify UI instead. `REACT_APP_OPENAI_API_KEY` is deliberately **not** omitted.

## Deploying to Firebase Hosting

```bash
npm run build
npx firebase-tools deploy
```

The `build/` output is already configured in `firebase.json`.
