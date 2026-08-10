# Testing

## Unit Tests (Vitest)

Unit tests live in `tests/unit/` and run against a Node environment via [Vitest](https://vitest.dev) (`vitest.config.ts`), with the `@` path alias resolved to the project root so tests can import app code the same way the app does.

Current coverage:

- `format.test.ts` — formatting utilities in `lib/utilities/format.ts` (e.g., currency/date formatting for PHP amounts).
- `permissions.test.ts` — RBAC logic in `lib/permissions/check.ts` and `lib/constants/permissions.ts` (role → permission checks, `isAdmin`/`isStaff`/`canAccessAdmin`).
- `validations.test.ts` — Zod schemas in `lib/validations/*` (auth, contact, onboarding), covering both valid input and expected validation failures.

Run them with:

```bash
npm run test        # single run
npm run test:watch  # watch mode while developing
```

**Conventions for new unit tests:**

- Co-locate new test files under `tests/unit/`, named `<subject>.test.ts`, mirroring the module under test (e.g., a new `lib/utilities/status.ts` helper gets `tests/unit/status.test.ts`).
- Prefer pure-function tests (validations, formatting, permission logic, status transitions) — anything that doesn't require a live Supabase connection or Next.js runtime is a good fit for this layer.
- Do not hit a real Supabase project from unit tests; mock the Supabase client where a function under test depends on it, or refactor the function to isolate the pure logic being tested.

## End-to-End Tests (Playwright) — Planned

[Playwright](https://playwright.dev) is installed (`@playwright/test`) and wired up via the `npm run test:e2e` script, ready for e2e specs to be added as the app stabilizes. Planned coverage, in priority order:

1. **Auth flows** — registration → email verification (mocked) → login → logout → password reset, asserting correct redirects at each step.
2. **Public site smoke test** — homepage and key marketing pages (`/services`, `/pricing`, `/portfolio`, `/blog`, `/contact`) load and the contact form submits successfully.
3. **Customer dashboard** — a seeded customer account can view their projects, files, invoices, and submit a support ticket.
4. **Admin dashboard access control** — a `customer`-role account is blocked from `/admin/**`; a staff account can reach the sections its permissions allow and is blocked from ones it doesn't.
5. **RLS-sensitive cross-account checks** — Customer A cannot view Customer B's data by manipulating a project/invoice ID in the URL.

**Conventions for e2e specs (once added):**

- Place spec files under a top-level `tests/e2e/` directory (mirroring `tests/unit/`), configured via a `playwright.config.ts` at the project root.
- Run against a dedicated test Supabase project (or a seeded local/staging database) — never against production data.
- Reset/seed test data between runs so specs are deterministic and can run in CI on every pull request.
- Keep e2e specs focused on user-visible behavior and critical paths (auth, RBAC boundaries, core CRUD flows) rather than duplicating unit-level logic coverage.

## CI Recommendation

Before merging, a pull request should pass, in order: `npm run lint` → `npm run type-check` → `npm run test` → `npm run build` → (once added) `npm run test:e2e` against a disposable test environment. Treat any failure in this chain as blocking.
