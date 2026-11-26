# CodeStash

CodeStash is a developer knowledge hub designed to keep useful resources in one searchable, organized place. Save the snippets, prompts, commands, notes, files, images, and links you rely on, then group them into collections for quick access.

## Product direction

CodeStash aims to help developers spend less time searching across chat histories, editor notes, bookmarks, and scattered files. The planned experience includes:

- **Typed resources:** snippets, prompts, commands, notes, files, images, and links.
- **Collections and tags:** organize related resources, including items that belong to multiple collections.
- **Search:** find resources by title, content, tag, or type.
- **Everyday tools:** favorites, pinned items, recent items, markdown editing, and data import/export.
- **AI assistance:** planned Pro features include tag suggestions, summaries, code explanations, and prompt optimization.

These are product goals, not claims that the features are already available.

## Project status

This repository is an early Next.js scaffold. The current application is a minimal homepage; authentication, persistence, resource management, search, and the planned integrations have not been implemented yet.

## Technology

The current application uses:

- Next.js 16 with the App Router
- React 19
- TypeScript
- Tailwind CSS 4

The planned backend architecture is documented in [context/project-overview.md](context/project-overview.md). It describes Prisma 7 with PostgreSQL, NextAuth, Cloudflare R2, Stripe, and OpenAI; these services are not configured in the current scaffold.

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available commands

```bash
npm run dev        # Start the development server
npm run lint       # Run ESLint
npx tsc --noEmit   # Check TypeScript types
npm run build      # Create a production build
npm start          # Serve a production build
```

## Project documentation

See [context/project-overview.md](context/project-overview.md) for the product requirements, planned data model, architecture, and UI direction.
