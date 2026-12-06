module.exports = (req, res) => {
  const payload = JSON.stringify({
    SUPABASE_URL: String(process.env.SUPABASE_URL || '').trim(),
    SUPABASE_ANON_KEY: String(process.env.SUPABASE_ANON_KEY || '').trim()
  });
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.statusCode = 200;
  res.end(`window.__ENV__ = ${payload};\n`);
};
