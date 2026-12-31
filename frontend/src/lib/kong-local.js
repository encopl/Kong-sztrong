// Temporary static PWA deployment. Remove the flag in netlify.toml to restore account UI.
export const LOCAL_PWA = import.meta.env?.VITE_KONG_LOCAL === '1'
  && import.meta.env?.VITE_MOBILE !== '1' && import.meta.env?.VITE_DEMO !== '1'
