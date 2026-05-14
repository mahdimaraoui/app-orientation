# Orientation Universitaire

Web application for university guidance and university search.

## Project Structure

- `backend/` - Express + TypeScript API with SQLite
- `frontend/` - React + TypeScript client
- `package.json` - Root scripts for running both parts together

## Requirements

- Node.js 18+
- npm

## Installation

Install dependencies for the root workspace, backend, and frontend:

```bash
npm install
cd backend && npm install
cd ../frontend && npm install
```

You can also use the root helper script:

```bash
npm run install-all
```

## Development

Run both apps from the root:

```bash
npm run dev
```

Run them separately if needed:

```bash
cd backend && npm start
cd frontend && npm start
```

## Build and Start

The root start script runs the backend build output:

```bash
npm start
```

## Notes

- Local environment files such as `.env` are ignored by git.
- The local SQLite database file is also ignored.