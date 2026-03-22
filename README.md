# Thumblify

Full-stack web app for **AI-powered YouTube thumbnail** generation: a **React (Vite)** frontend talks to an **Express + TypeScript** API backed by **MongoDB**, with image generation via **Hugging Face** and hosting uploads on **Cloudinary**.

## Tech stack

| Area        | Technologies |
|------------|----------------|
| **Client** | React 19, Vite 7, Tailwind CSS 4, React Router, Axios |
| **Server** | Express 5, TypeScript, Mongoose, express-session + MongoDB store |
| **AI / media** | Hugging Face Inference (`HF_TOKEN`), Cloudinary uploads |
| **Data**   | MongoDB (`MONGODB_URL`) |

## Project structure

```
Thumblify/
├── client/          # Vite + React frontend
│   └── src/
└── server/          # Express API (TypeScript)
    ├── controllers/
    ├── routes/
    ├── models/
    └── configs/
```

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [MongoDB](https://www.mongodb.com/) connection string (local or Atlas)
- API credentials as listed below

## Getting started

### 1. Install dependencies

```bash
cd client && npm install
cd ../server && npm install
```

### 2. Environment variables

**Server** — create `server/.env` (do **not** commit; it is gitignored):

| Variable | Purpose |
|----------|---------|
| `MONGODB_URL` | MongoDB connection string (DB + session store) |
| `SESSION_SECRET` | Secret for `express-session` |
| `HF_TOKEN` | [Hugging Face](https://huggingface.co/settings/tokens) API token for image generation |
| `PORT` | API port (optional; default **3000**) |

Cloudinary uploads use the official SDK; configure credentials per [Cloudinary Node.js docs](https://cloudinary.com/documentation/node_integration) (e.g. `CLOUDINARY_URL` or `CLOUDINARY_*` env vars) so `cloudinary.uploader.upload` works.

**Client** — optional `client/.env` for the API base URL:

| Variable | Purpose |
|----------|---------|
| `VITE_BASE_URL` | Backend origin (defaults to `http://localhost:3000` in `client/src/configs/api.ts`) |

### 3. Run in development

**Terminal 1 — API**

```bash
cd server
npm run server
```

**Terminal 2 — frontend**

```bash
cd client
npm run dev
```

- Frontend dev server: **http://localhost:5173** (Vite default)  
- API: **http://localhost:3000** (or your `PORT`)

CORS is configured for `http://localhost:5173` and `http://localhost:3000` in `server/server.ts`.

### 4. Production build

```bash
cd client && npm run build
cd ../server && npm run build
```

Serve the client `dist` with any static host; run the server with `npm start` (or your process manager) with env vars set on the host.

## API overview

Routes are mounted under:

- `/api/auth` — authentication
- `/api/thumbnail` — thumbnail generation & related actions
- `/api/user` — user-related endpoints

## Contributing

1. Fork / clone the repo  
2. Create a branch for your feature  
3. Open a pull request with a short description of changes  

## License

Specify your license in `package.json` or add a `LICENSE` file when you publish the repo.
