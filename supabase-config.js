// Values are injected at runtime from .env via server.js (/env.js) so no keys are stored in frontend source files.
const envConfig = window.__ENV__ || {};
const SUPABASE_URL = String(envConfig.SUPABASE_URL || '').trim();
const SUPABASE_ANON_KEY = String(envConfig.SUPABASE_ANON_KEY || '').trim();

window.sb = null;
const supabaseIsConfigured = /^https:\/\/[^/]+\.supabase\.co$/.test(SUPABASE_URL)
  && SUPABASE_ANON_KEY !== ''
  && SUPABASE_ANON_KEY !== 'YOUR_SUPABASE_ANON_KEY';

if (supabaseIsConfigured && !window.supabase) {
  console.error('Supabase JS failed to load. Check your internet connection or CDN access.');
}

if (supabaseIsConfigured && window.supabase) {
  window.sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} else if (!supabaseIsConfigured) {
  console.error('Configure SUPABASE_URL and SUPABASE_ANON_KEY in .env (local) or Vercel Environment Variables (deployed) and start with "npm start".');
}
