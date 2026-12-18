# KONG SZTRONG — Netlify + account API deployment

The Netlify site is a static Vite/PWA frontend. Passkey registration, sign-in, password sign-in and profile sync are handled by the openGym Node API in `/api`; a static Netlify deploy does **not** run that server. A working account flow requires a separately hosted persistent API service.

## Required API service

1. Deploy the repository's Node API on a persistent host/container (not a static-site publish and not an ephemeral function with local JSON storage).
2. Give the API a stable HTTPS URL and persistent `DATA_DIR` storage. Keep the database and user media across restarts/deploys.
3. Set `ORIGIN=https://kong-sztrong.netlify.app` and `RP_ID=kong-sztrong.netlify.app` for the current Netlify hostname. If the frontend gets a custom domain, change both to that exact origin and its hostname.
4. Configure the API's CORS allowlist for the frontend origin and credentialed requests. The session cookie must be secure, HttpOnly, and usable from the frontend origin. Cross-site third-party cookies may be blocked by Safari; the most robust production setup is a frontend and API on the same custom site, with a same-origin reverse proxy for `/api/*`.
5. In Netlify, set build environment variable `VITE_API_BASE_URL` to the API's HTTPS origin (no trailing slash), then trigger a fresh production build. This frontend now routes API and media requests through that configured base.
6. Verify `GET <API_URL>/api/config` returns JSON (not the frontend's index.html), then test profile creation, passkey sign-in, session persistence, logout, and syncing between two browsers.

## Important

Do not put database credentials, admin secrets, or private API keys in `VITE_*` variables: Vite embeds those values in public frontend assets. Only the public API origin belongs there. Until the persistent API is deployed and configured, guest mode is local to that browser and account login cannot work reliably.
