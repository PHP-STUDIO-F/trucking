# Mapbox setup (Vercel)

1. Vercel → Project → Settings → Environment Variables
2. Add `MAPBOX_ACCESS_TOKEN` = your `pk.…` public token (enable Production, Preview, Development)
3. Redeploy (env vars only apply to new deployments)
4. In Mapbox console → Tokens → restrict the token to your domain URLs (e.g. https://truckingwithphp.com)

The map lives at `/coverage.html` and fetches the token from `/api/mapbox-token`.
