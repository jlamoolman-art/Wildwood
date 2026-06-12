# Wildwood

Raw power, resilient strength.

A personal home-training web app: dumbbell exercise library, routine builder,
workout logging with PRs, daily water & protein tracking, fish-free South
African high-protein dinners, and one-tap Strava export.

---

## 1. Run it on your computer first (optional but recommended)

You need Node.js installed (free, from https://nodejs.org — choose the LTS version).

Open a terminal in this folder, then:

```
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173). That's Wildwood
running locally.

## 2. Put it online for free with Vercel

The easiest route, no command line needed after this:

1. Create a free account at https://github.com and a new repository called
   `wildwood`. Upload everything in this folder (GitHub has an
   "uploading an existing file" link on the empty-repo page — drag the whole
   folder contents in, including the `src` and `public` folders).
2. Create a free account at https://vercel.com and choose **Add New → Project**.
3. Pick your `wildwood` repository. Vercel auto-detects Vite — just press
   **Deploy**.
4. About a minute later you'll get a live address like
   `https://wildwood-yourname.vercel.app`.

Every time you change the code on GitHub, Vercel redeploys automatically.

(Netlify works the same way if you prefer it: https://netlify.com → Add new
site → Import an existing project.)

## 3. Install it on your phone like an app

1. Open your live Vercel address in Safari (iPhone) or Chrome (Android).
2. iPhone: Share button → **Add to Home Screen**.
   Android: menu (⋮) → **Add to Home screen / Install app**.
3. You'll get a Wildwood icon (your logo) that opens full-screen, and it
   keeps working offline thanks to the built-in service worker.

## 4. Where your data lives

All logs (workouts, routines, water, protein) are stored in that browser's
localStorage — private to your device, no account needed. Two consequences:

- Clearing the browser's site data erases your logs.
- Data does not sync between devices. If you want cloud sync later (and the
  foundation for true automatic Strava/Garmin syncing), the next step is a
  free Supabase or Firebase backend — a separate, bigger piece of work.

## 5. Getting workouts onto Strava / Garmin

After finishing a workout, open **History → Copy for Strava**, then in the
Strava app: **+ → Manual activity → Weight Training**, and paste into the
description. If your Strava and Garmin Connect accounts are linked, the
activity flows into your Garmin feed automatically.

## Project layout

```
index.html              app shell + PWA wiring
public/                 icons, manifest, service worker
src/App.jsx             the entire Wildwood app (edit this)
src/main.jsx            React entry point
```

To edit the exercise database, routines logic, recipes, or quotes, everything
is near the top of `src/App.jsx` in plainly named lists (DB, RECIPES, quotes).
