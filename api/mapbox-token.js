// Vercel serverless function: hands the Mapbox public token to the browser.
// Set MAPBOX_ACCESS_TOKEN in Vercel → Project → Settings → Environment Variables.
module.exports = (req, res) => {
  const token = process.env.MAPBOX_ACCESS_TOKEN || process.env.MAPBOX_TOKEN;
  if (!token) {
    res.status(500).json({ error: 'MAPBOX_ACCESS_TOKEN is not set' });
    return;
  }
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).json({ token });
};
