# Running YouExplore locally

This covers exactly what you need to get both the backend API and the frontend running on your machine, including fixing the MongoDB connection error you were seeing (`MongoServerSelectionError: connection <monitor> to [::1]:27017 timed out`) — that error just means no MongoDB server was listening on port 27017, not that anything in the code was broken.

## 1. Install prerequisites

- **Node.js** 18+ (you can check with `node -v` in a terminal).
- **MongoDB** — pick ONE of the two options below.

### Option A — MongoDB running locally (matches the current `.env`)

1. Download and install **MongoDB Community Server** for Windows: https://www.mongodb.com/try/download/community
2. During setup, install it as a Windows Service (default option) — this makes MongoDB start automatically in the background, so you don't need to launch it manually each time.
3. Open **MongoDB Shell (`mongosh`)** and create the app's database user (this matches what's already in `backend/.env`):
   ```js
   use tourismAI
   db.createUser({
     user: "tourismadmin",
     pwd: "Tourism123",
     roles: [{ role: "readWrite", db: "tourismAI" }]
   })
   ```
4. That's it — MongoDB now runs automatically in the background whenever your PC is on, listening on `localhost:27017`.

### Option B — MongoDB Atlas (free cloud database, no local install)

1. Create a free cluster at https://www.mongodb.com/cloud/atlas/register
2. Under **Database Access**, create a user with a password.
3. Under **Network Access**, allow access from your current IP (or `0.0.0.0/0` for simplicity during development).
4. Get your connection string from **Connect → Drivers** — it looks like `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/tourismAI`
5. Replace the `MONGO_URI` line in `backend/.env` with that string.

Either option works — Option A matches what's already configured; Option B needs zero local installs.

## 2. Install dependencies

Open a terminal in each folder and run `npm install`:

```
cd backend
npm install

cd ../frontend-final
npm install
```

## 3. Seed the database

Still inside `backend/`:

```
npm run seed
```

This loads ~44 Nigerian attractions and ~29 events, and — importantly — creates a default **admin account** if one doesn't already exist:

- Email: `admin@youexplore.com`
- Password: `Admin123!`

(Regular accounts you register through the site are always created as normal users — this seeded account is the only way to reach `/admin` without manually editing the database.)

You can re-run `npm run seed` any time; it wipes and reloads attractions/events but won't duplicate or overwrite the admin account.

## 4. Start both servers

In two separate terminals:

```
# Terminal 1
cd backend
npm run dev        # starts the API on http://localhost:5000

# Terminal 2
cd frontend-final
npm run dev        # starts the site on http://localhost:3000
```

Open **http://localhost:3000** in your browser.

## 5. Optional: run the backend smoke test

There's already a full smoke test covering auth, attractions, events, reviews, recommendations, and saved destinations. With MongoDB running:

```
cd backend
npm run smoke-test
```

It spins up the server itself, runs ~25 checks against the real API, and reports pass/fail — a quick way to confirm the backend is genuinely working after any change.

## Troubleshooting

- **`MongoServerSelectionError` / connection timed out** — MongoDB isn't running. If you installed it as a Windows Service (Option A), open Services (`services.msc`) and confirm "MongoDB" is running. If using Atlas (Option B), double check `MONGO_URI` in `backend/.env` and that your IP is allowed under Network Access.
- **Frontend loads but shows no attractions/events** — the backend isn't reachable or the database is empty. Confirm `backend/dev` is running without errors, and that you've run `npm run seed`.
- **Can't log into `/admin`** — make sure you've run `npm run seed` at least once (creates the admin account), then log in with `admin@youexplore.com` / `Admin123!`.
