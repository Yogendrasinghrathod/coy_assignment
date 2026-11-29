
## Layout

```
src/
  app/api/           GET /api/feed, POST /api/swipe, GET /api/matches
  components/
    layout/          App shell, tab bar, logo
    home/            Blank Home tab
    discover/        Swipe deck, match modal, matches list
  server/            MongoDB connection, models, discover logic, seed helper
  data/profiles.json Seed source
  types/
scripts/seed.ts      npm run seed
```

## Setup

1. Put your Atlas URI in `.env.local` as `MONGODB_URI`.
2. Atlas → Network Access → allow this computer’s IP.
3. `npm run seed` to load 32 profiles (not automatic).
4. `npm run dev` — phone on the same Wi‑Fi: use the **Network** URL in the terminal.
