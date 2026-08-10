# Local Development Guide

This guide covers setting up Apex Technology on your machine, day-to-day commands, and fixes for the most common local issues (including Windows-specific ones).

## 1. Install Node.js

Install **Node.js 20 LTS or newer** (Next.js 15 requires Node 18.18+; Node 20 is recommended and matches the production/CI environment).

- **Windows/macOS**: download from [nodejs.org](https://nodejs.org) or install via a version manager:
  ```bash
  nvm install 20
  nvm use 20
  ```
- Verify:
  ```bash
  node -v   # v20.x.x or higher
  npm -v
  ```

## 2. Clone and Install Dependencies

```bash
git clone <repository-url> apex-technology
cd apex-technology
npm install
```

This installs everything in `package.json`, including Next.js 15, React 19, Tailwind CSS 4, Supabase clients, TanStack Query, Zod, React Hook Form, Framer Motion, and the dev toolchain (ESLint, TypeScript, Vitest, Playwright).

## 3. Configure Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in, at minimum, your Supabase project's values (see [SUPABASE_SETUP.md](SUPABASE_SETUP.md) if you don't have a project yet):

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Apex Technology
NEXT_PUBLIC_SUPABASE_URL=https://<your-project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
```

`.env.local` is gitignored — never commit it. If you skip Supabase configuration entirely, the app still runs in **demo mode** using static sample data from `lib/demo/`, which is useful for quick UI work that doesn't touch real data.

## 4. Run the Dev Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000). Next.js's Fast Refresh will hot-reload most edits without a full page reload.

## 5. Type-Check

```bash
npm run type-check
```

Runs `tsc --noEmit` — this catches type errors without producing build output. Run this before committing, and always before opening a pull request.

## 6. Lint

```bash
npm run lint
```

Runs ESLint with `eslint-config-next` (Next.js + TypeScript + React rules). Fix reported issues before committing; CI/build should be treated as failing if lint errors are present.

## 7. Run Tests

```bash
npm run test        # run unit tests once (Vitest)
npm run test:watch  # run unit tests in watch mode
npm run test:e2e    # run end-to-end tests (Playwright)
```

Unit tests live in `tests/unit/` and currently cover formatting utilities, permission checks, and validation schemas. See [TESTING.md](TESTING.md) for the full testing strategy.

## 8. Build Locally

Before pushing significant changes, confirm the production build succeeds:

```bash
npm run build
npm run start
```

`npm run build` catches issues that only surface in production mode (e.g., stricter type/serialization checks, missing `"use client"` directives). `npm run start` serves the built app on port 3000 for a final manual check.

## Common Issues

### Missing or incorrect environment variables
**Symptom:** Pages show demo/sample data, or you see `Missing Supabase admin credentials`.
**Fix:** Confirm `.env.local` exists (not just `.env.example`) and contains real values, then restart `npm run dev` — Next.js only reads env files at server startup.

### File/route naming conventions
**Symptom:** A new page or component doesn't show up, or Next.js reports a routing conflict.
**Fix:** Follow the existing conventions:
- Route segments use lowercase, hyphenated folder names (`app/(customer)/dashboard/support/new/page.tsx`).
- Route groups are parenthesized (`(public)`, `(auth)`, `(customer)`, `(admin)`) and don't appear in the URL.
- Dynamic segments use bracket syntax matching existing patterns (`[id]`, `[slug]`).
- Component files are kebab-case (`dashboard-sidebar.tsx`), exporting a PascalCase component.

### Windows path issues
**Symptom:** Errors mentioning path length, backslashes, or "cannot find module" only on Windows.
**Fix:**
- Keep the project close to the drive root (e.g., `C:\dev\apex-technology`) — deeply nested paths combined with `node_modules` can exceed Windows' historical path-length limits.
- Enable long path support if needed: run PowerShell as Administrator and execute
  ```powershell
  New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name "LongPathsEnabled" -Value 1 -PropertyType DWORD -Force
  ```
  then restart your machine.
- Always use forward slashes or Node path utilities in code (`path.join`, `path.resolve`) — never hardcode backslash paths — so behavior stays consistent across contributors' operating systems.
- If `npm install` fails with `EPERM`/file-lock errors, close any editor/terminal with an open handle in `node_modules` (including antivirus real-time scanning) and retry.

### Port already in use
**Symptom:** `Error: listen EADDRINUSE: address already in use :::3000`.
**Fix:** Stop the other process using port 3000, or run on a different port: `npm run dev -- -p 3001` (and update `NEXT_PUBLIC_APP_URL` accordingly for auth redirects to work).

### Stale TypeScript build info
**Symptom:** `type-check` or the editor's TypeScript server reports outdated/incorrect errors after a large change.
**Fix:** Delete `tsconfig.tsbuildinfo` and the `.next` folder, then restart the TypeScript server in your editor and re-run `npm run type-check`.

### Styles not updating
**Symptom:** Tailwind classes don't seem to apply after editing `app/globals.css` or component classes.
**Fix:** Restart `npm run dev` — Tailwind CSS 4's PostCSS plugin (`@tailwindcss/postcss`) watches source files but a full restart resolves most caching edge cases; also confirm the class names aren't being stripped by a typo (Tailwind only generates classes it can statically find in source).
