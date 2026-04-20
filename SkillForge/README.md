# SkillForge

SkillForge is a full-stack gamified learning platform built with React, Vite, Tailwind CSS, Node.js, Express, MongoDB, and JWT authentication. Users complete actionable tasks, earn XP and credits, level up, maintain streaks, convert credits into ACoins, and compete on global and per-skill leaderboards.

## Stack

- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Authentication: JWT + Google Identity token verification

## Project structure

```text
client/
server/
  models/
  routes/
  controllers/
  middleware/
  config/
  services/
  utils/
```

## Included features

- Email and password signup/login with bcrypt password hashing
- Google Sign-In endpoint prepared for Google Identity credentials
- 25 seeded skill tracks with 5 actionable tasks each
- XP, level, credits, ACoins, and daily streak progression
- Credits to ACoins conversion at 100 credits = 1 ACoin
- Mock ACoins purchase flow
- Global leaderboard by XP
- Per-skill leaderboard by skill XP
- Modular placeholder AI guidance service for task hints and next-step suggestions

## Environment setup

### Server

Create `server/.env` from `server/.env.example`:

```bash
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/skillforge
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
```

### Client

Create `client/.env` from `client/.env.example`:

```bash
VITE_API_URL=/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
```

`VITE_API_URL=/api` works with the included Vite proxy during local development. If you deploy the frontend and backend separately, set it to the full API origin such as `https://api.yourdomain.com/api`.

## Run locally

Open two terminals from the project root.

### Terminal 1: backend

```bash
cd server
npm install
npm run dev
```

### Terminal 2: frontend

```bash
cd client
npm install
npm run dev
```

The app will run on:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## API endpoints

### Auth

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/google`

### User

- `GET /api/user`
- `POST /api/user/select-skill`
- `POST /api/user/complete-task`
- `POST /api/user/convert-credits`
- `POST /api/user/buy-acoins`

### Leaderboard

- `GET /api/leaderboard/global`
- `GET /api/leaderboard/:skill`

## How progression works

- Completing a task grants `+10 XP` and `+10 Credits`
- Users level up every `50 XP`
- Completing at least one task each day increases the streak
- Missing a day resets the streak and the next completed day starts a new streak at 1
- Credits convert to ACoins at `100 Credits = 1 ACoin`

## Notes

- Skills and tasks are seeded in [server/config/skills.js](C:\Users\manan\Desktop\SkillForge\server\config\skills.js)
- The AI service is a modular placeholder in [server/services/aiService.js](C:\Users\manan\Desktop\SkillForge\server\services\aiService.js) and is ready to be swapped with Gemini or another provider later
- The frontend expects the backend API contract defined in the included Express routes and controllers
