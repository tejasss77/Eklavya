# SkillBridge Connect

Skill-sharing platform with a clean split architecture:

- Frontend: React + Vite + Tailwind + shadcn/ui
- Backend: Node.js + Express + MongoDB + JWT

## Project Structure

```text
skillbridge-connect/
	Frontend/
		src/
		public/
		package.json
		vite.config.js
		...
	Backend/
		config/
		models/
		controllers/
		routes/
		middleware/
		utils/
		package.json
		server.js
	package.json   # root orchestrator scripts
```

## Setup

### 1) Install dependencies

```sh
npm install
npm --prefix Frontend install
npm --prefix Backend install
```

### 2) Configure environment variables

Create files from examples:

- Backend/.env (copy Backend/.env.example)
- Frontend/.env (copy Frontend/.env.example)

### 3) Run in development

From project root:

```sh
npm run dev
```

Or run separately:

```sh
npm run dev:backend
npm run dev:frontend
```

## Available Root Scripts

- `npm run dev` — run frontend + backend together
- `npm run dev:frontend` — run only frontend
- `npm run dev:backend` — run only backend
- `npm run build` — build frontend
- `npm run lint` — lint frontend
- `npm run test` — run frontend tests
