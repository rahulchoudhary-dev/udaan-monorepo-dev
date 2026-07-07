# Udaan

Full-stack application with a **Next.js** client and an **Express + Sequelize** API server.

## Structure

```
udaan/
├── client/   # Next.js 16 · React 19 · TypeScript · Tailwind CSS · TanStack Query · Axios
└── server/   # Node.js · Express 5 · Sequelize 6 (PostgreSQL) · TypeScript
```

## Quick start

Run the two apps in separate terminals.

**Server** (see [server/README.md](server/README.md) for details):

```bash
cd server
npm install
cp .env.example .env   # edit to match your PostgreSQL
npm run dev            # http://localhost:5000
```

**Client:**

```bash
cd client
npm install
cp .env.example .env.local   # NEXT_PUBLIC_API_URL defaults to the server above
npm run dev                  # http://localhost:3000
```

## How they connect

The client talks to the server through a shared Axios instance
([client/src/lib/axios.ts](client/src/lib/axios.ts)) whose base URL comes from
`NEXT_PUBLIC_API_URL`. Data fetching goes through TanStack Query hooks
(see [client/src/hooks/use-health.ts](client/src/hooks/use-health.ts) calling the
server's `GET /api/health` endpoint as a working example).
