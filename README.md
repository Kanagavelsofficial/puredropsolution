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

Deploy the contents of `dist/` to Netlify. The SPA fallback in `public/_redirects` is copied into `dist/` during the build so direct visits and refreshes on `/machines`, `/videos`, `/reviews`, and `/contact` load the React app.