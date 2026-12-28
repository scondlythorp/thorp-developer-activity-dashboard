# Thorp Developer Activity Dashboard

> A personalized Spotify listening analytics dashboard powered by the Spotify Web API, React, and Express.

Customized and maintained by **scondlythorp** based on [spotify-profile](https://github.com/bchiang7/spotify-profile) by Brittany Chiang (ISC License).

## Attribution & Modifications

- **Original project:** [`bchiang7/spotify-profile`](https://github.com/bchiang7/spotify-profile) (author: Brittany Chiang, ISC License)
- **Customizations in this repository:**
  - Rebranded UI metadata, manifest, and login screen to **Thorp Developer Activity Dashboard**.
  - Updated local `.env.example` defaults and replaced hardcoded production login URL with `REACT_APP_LOGIN_URI` env var support.
  - Added graceful handling on `/login` when Spotify credentials are not yet configured.
  - Replaced deprecated `new Buffer.from(...)` calls with `Buffer.from(...)` and fixed `App.test.js` import path.
  - Converted relative favicon/OG asset paths in `client/public/index.html` to `%PUBLIC_URL%`.

## Tech Stack

- **Frontend:** Create React App (`react-scripts`), React 16, Reach Router, Styled Components, Chart.js
- **Backend:** Node.js, Express, Spotify Web API OAuth Authorization Code Flow

## Local Setup

1. [Register a Spotify App](https://developer.spotify.com/dashboard/applications) and add `http://localhost:8888/callback` as a Redirect URI.
2. Copy `.env.example` to `.env` in the repository root and fill in `CLIENT_ID` and `CLIENT_SECRET`:

   ```bash
   cp .env.example .env
   ```

3. Install dependencies:

   ```bash
   npm install --legacy-peer-deps
   cd client && npm install --legacy-peer-deps
   ```

4. Run the app (on Node.js 17+, webpack 4 requires `--openssl-legacy-provider` for the React client):

   ```bash
   # Terminal 1 — Express OAuth backend (http://localhost:8888)
   npm run server

   # Terminal 2 — React client (http://localhost:3000)
   cd client
   NODE_OPTIONS=--openssl-legacy-provider npm start
   ```

   On Windows PowerShell:

   ```powershell
   $env:NODE_OPTIONS="--openssl-legacy-provider"; npm start
   ```

## Notes

- Without Spotify API credentials in `.env`, the React login screen loads at `http://localhost:3000`, and `/login` returns a clear JSON notice instead of redirecting with an undefined client ID.
- Never commit `.env` or API secrets.
