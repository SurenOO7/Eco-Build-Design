# WoodFrame - SIP Panel House Construction Website

## Overview

WoodFrame is a full-stack web application for a Russian SIP (Structural Insulated Panel) house construction company. It serves as a marketing and lead-generation website where visitors can browse house project designs, view project details, and submit consultation inquiries. The site is bilingual (primarily Russian content) with a brown/amber construction-themed design.

The app follows a monorepo structure with a React frontend, Express backend, PostgreSQL database, and shared type definitions between client and server.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Directory Structure
- `client/` — React frontend (Vite-powered SPA)
- `server/` — Express backend API server
- `shared/` — Shared schemas, types, and route definitions used by both client and server
- `migrations/` — Drizzle ORM database migrations
- `script/` — Build scripts

### Frontend Architecture
- **Framework:** React 18 with TypeScript
- **Bundler:** Vite with HMR support
- **Routing:** Wouter (lightweight client-side router)
- **State/Data Fetching:** TanStack React Query for server state management
- **UI Components:** shadcn/ui (new-york style) built on Radix UI primitives
- **Styling:** Tailwind CSS with CSS variables for theming (brown/amber color palette)
- **Forms:** React Hook Form with Zod validation via `@hookform/resolvers`
- **Path aliases:** `@/` maps to `client/src/`, `@shared/` maps to `shared/`

**Pages:**
- `/` — Home page with hero, featured projects, technology info, and inquiry form
- `/projects` — Project catalog with category filtering
- `/projects/:id` — Individual project detail page
- `/contact` — Contact page with inquiry form and company info

### Backend Architecture
- **Framework:** Express 5 running on Node.js with TypeScript (via tsx)
- **HTTP Server:** Node's native `http.createServer` wrapping Express
- **API Pattern:** RESTful JSON API under `/api/` prefix
- **Development:** Vite dev server middleware integrated into Express for HMR
- **Production:** Static file serving from `dist/public/` with SPA fallback

**API Endpoints:**
- `GET /api/projects` — List all projects
- `GET /api/projects/:id` — Get single project
- `POST /api/inquiries` — Submit a consultation inquiry

### Shared Layer (`shared/`)
- `schema.ts` — Drizzle ORM table definitions and Zod validation schemas (projects, inquiries)
- `routes.ts` — API route definitions with paths, methods, and response schemas (acts as a contract between frontend and backend)

### Data Storage
- **Database:** PostgreSQL
- **ORM:** Drizzle ORM with `drizzle-zod` for schema-to-validation bridge
- **Connection:** `node-postgres` (pg) Pool via `DATABASE_URL` environment variable
- **Schema Management:** `drizzle-kit push` for schema synchronization (no migration files needed for dev)
- **Storage Pattern:** Repository pattern via `IStorage` interface in `server/storage.ts` with `DatabaseStorage` implementation

### Database Schema
Two tables:
1. **projects** — `id`, `title`, `description`, `imageUrl`, `price`, `area` (sq meters), `category`, `featured` (boolean)
2. **inquiries** — `id`, `name`, `email`, `phone`, `message`, `createdAt`

The server seeds initial project data if the projects table is empty on startup.

### Build Process
- **Client:** Vite builds to `dist/public/`
- **Server:** esbuild bundles to `dist/index.cjs` with selective dependency bundling (allowlist pattern to reduce cold start syscalls)
- **Dev:** `tsx server/index.ts` with Vite middleware for HMR
- **Prod:** `node dist/index.cjs` serving static files

### Key Design Decisions
1. **Shared route definitions** — The `shared/routes.ts` file defines API contracts used by both client fetch hooks and server handlers, reducing drift between frontend and backend.
2. **Drizzle + Zod integration** — `drizzle-zod` generates Zod schemas from database table definitions, ensuring validation matches the database schema exactly.
3. **shadcn/ui component library** — Components are copied into the project (not installed as a package), allowing full customization. Located in `client/src/components/ui/`.
4. **CSS variables theming** — All colors defined as HSL CSS variables in `index.css`, making theme changes centralized.

## External Dependencies

### Required Services
- **PostgreSQL Database** — Required. Connection via `DATABASE_URL` environment variable. Used with Drizzle ORM and `connect-pg-simple` for session storage.

### Key NPM Packages
- **Frontend:** React, Vite, Wouter, TanStack React Query, Radix UI, Tailwind CSS, React Hook Form, Zod, Lucide React (icons), Embla Carousel, Recharts
- **Backend:** Express 5, Drizzle ORM, pg (node-postgres), Zod, nanoid
- **Build:** esbuild, tsx, drizzle-kit

### External Assets
- Google Fonts: Inter, Montserrat, DM Sans, Fira Code, Geist Mono, Architects Daughter
- Unsplash images for project photos (loaded via URLs in seed data)

### Environment Variables
- `DATABASE_URL` — PostgreSQL connection string (required)
- `NODE_ENV` — Controls dev vs production behavior