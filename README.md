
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



## 2 features 

### 1. Couple Games 🎮

I was thinking of adding a Couple Games section where two matched users can play some fun games together. It could have games like This or That, Would You Rather, fun quizzes, and random questions. The idea is to give couples something fun to do instead of just chatting all the time. It can also help them get to know each other better and make their conversations less boring.

### 2. Virtual Gifts 🎁

I also want to add a Virtual Gifts feature where users can send small digital gifts to their matches, like roses, chocolates, hearts, teddy bears, etc. Whenever someone sends a gift, the other person gets a notification and sees a cute little animation. It's just a fun way to express feelings, show interest, or make someone's day a little better.
