# Pure Drop Water Solutions

## Run locally (Windows Command Prompt)

```cmd
cd /d D:\Projects\WaterDrop
npm install
npm run dev
```

## Build for deployment

```cmd
npm run lint
npm run build
```

## Deploy to Render

The root `render.yaml` configures a Render static site with `npm ci && npm run build`, publishes `dist/`, and rewrites route requests to `index.html`. This lets React Router handle direct visits and browser refreshes on `/machines`, `/videos`, `/reviews`, and `/contact`.

For an existing Render service, sync the Blueprint from this repository or add the same rewrite in **Render Dashboard → Static Site → Redirects/Rewrites**:

| Action | Source | Destination |
| --- | --- | --- |
| Rewrite | `/*` | `/index.html` |

Keep the publish directory set to `dist`. The `public/_redirects` file is the equivalent fallback for Netlify deployments.