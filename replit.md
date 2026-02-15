# StudyAI - AI-Powered Study Assistant

## Overview

StudyAI is a full-stack web application that helps students study more effectively by uploading PDF documents and interacting with an AI assistant that can answer questions about their study materials. The app features document management (upload, view, delete PDFs), an AI chat interface with document context selection, and user authentication via Replit Auth.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Overall Structure
The project follows a monorepo pattern with three main directories:
- `client/` — React frontend (SPA)
- `server/` — Express.js backend
- `shared/` — Shared types, schemas, and route definitions used by both client and server

### Frontend Architecture
- **Framework**: React with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side router)
- **State Management**: TanStack React Query for server state; no dedicated client state library
- **UI Components**: shadcn/ui component library (New York style) built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming, custom fonts (Plus Jakarta Sans, Outfit)
- **Animations**: Framer Motion for page transitions
- **File Uploads**: react-dropzone for drag-and-drop PDF upload
- **Path aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend Architecture
- **Framework**: Express.js with TypeScript, run via tsx in development
- **API Pattern**: RESTful JSON API under `/api/` prefix
- **Authentication**: Replit Auth (Passport.js + OpenID Connect). Sessions stored in PostgreSQL via `connect-pg-simple`. Auth routes at `/api/login`, `/api/logout`, `/api/auth/user`
- **File Uploads**: Multer middleware, files stored in `./uploads/` directory on disk, 10MB limit
- **AI Integration**: OpenAI SDK configured to use either OpenRouter or Replit AI Integrations as the LLM backend. Supports text chat, voice chat (audio SSE streaming), and image generation
- **Build**: esbuild for server bundling to CJS, Vite for client build. Output goes to `dist/`

### Database & ORM
- **Database**: PostgreSQL (required, connection via `DATABASE_URL` environment variable)
- **ORM**: Drizzle ORM with `drizzle-zod` for schema validation
- **Schema Location**: `shared/schema.ts` exports all tables; models split into `shared/models/auth.ts` and `shared/models/chat.ts`
- **Migrations**: Drizzle Kit with `drizzle-kit push` (no migration files, direct push to DB)
- **Key Tables**:
  - `users` — User profiles (Replit Auth managed)
  - `sessions` — Session storage (Replit Auth managed, do not drop)
  - `documents` — Uploaded PDF documents with extracted text content for RAG
  - `conversations` — AI chat conversation threads
  - `messages` — Individual messages within conversations

### Storage Layer
- `server/storage.ts` — Document CRUD operations (DatabaseStorage class implementing IStorage interface)
- `server/replit_integrations/auth/storage.ts` — User upsert/get for auth
- `server/replit_integrations/chat/storage.ts` — Conversation and message CRUD

### Replit Integrations
The `server/replit_integrations/` and `client/replit_integrations/` directories contain pre-built integration modules:
- **auth/** — Replit Auth setup (Passport + OIDC + session management). Do NOT modify the sessions or users tables
- **chat/** — Conversation/message storage and chat routes with OpenAI streaming
- **audio/** — Voice recording, playback, speech-to-text, text-to-speech with AudioWorklet
- **image/** — Image generation via OpenAI/gpt-image-1
- **batch/** — Batch processing utility with rate limiting and retries

### Key Design Decisions
1. **Shared schema approach**: Database schemas and route definitions live in `shared/` so both client and server can import types, ensuring type safety across the stack
2. **Replit Auth over custom auth**: Uses Replit's built-in OIDC auth rather than username/password, simplifying auth flow
3. **File storage on disk**: PDF uploads stored locally in `./uploads/` rather than cloud storage — simple but not horizontally scalable
4. **OpenRouter fallback**: AI routes check for `OPENROUTER_API_KEY` first, falling back to Replit AI Integrations API key, allowing flexible LLM provider switching

## External Dependencies

### Required Environment Variables
- `DATABASE_URL` — PostgreSQL connection string (mandatory)
- `SESSION_SECRET` — Secret for express-session cookie signing
- `REPL_ID` — Set automatically by Replit, used for OIDC client registration
- `ISSUER_URL` — OIDC issuer URL (defaults to `https://replit.com/oidc`)
- `OPENROUTER_API_KEY` or `AI_INTEGRATIONS_OPENAI_API_KEY` — API key for AI features
- `AI_INTEGRATIONS_OPENAI_BASE_URL` — Base URL for Replit AI Integrations (when not using OpenRouter)

### Third-Party Services
- **PostgreSQL** — Primary data store for users, sessions, documents, conversations, messages
- **OpenAI API** (via OpenRouter or Replit AI Integrations) — Powers AI chat, voice features, and image generation
- **Replit Auth (OIDC)** — User authentication provider

### Key NPM Dependencies
- `express`, `express-session` — HTTP server and sessions
- `drizzle-orm`, `drizzle-kit`, `drizzle-zod` — Database ORM and schema validation
- `pg`, `connect-pg-simple` — PostgreSQL driver and session store
- `passport`, `openid-client` — Authentication
- `openai` — AI API client
- `multer` — File upload handling
- `react`, `react-dom`, `wouter` — Frontend framework and routing
- `@tanstack/react-query` — Server state management
- `tailwindcss`, `@radix-ui/*`, `class-variance-authority` — UI styling and components
- `framer-motion` — Animations
- `zod` — Runtime schema validation
- `vite`, `esbuild`, `tsx` — Build tooling