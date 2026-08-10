# Vercel Deployment Guide

Apex Technology is built to deploy on [Vercel](https://vercel.com) with Supabase as the backend. Follow these steps in order for a clean first deployment.

## Step 1: Prepare

Before pushing anything, confirm the app is in a deployable state locally:

```bash
npm install
npm run lint
npm run type-check
npm run build
```

- `npm install` ensures `package-lock.json` matches `package.json` exactly (Vercel installs from the lockfile).
- `npm run lint` and `npm run type-check` must both pass with zero errors — fix them now rather than discovering them in a failed Vercel build.
- `npm run build` must complete successfully. This is the same command Vercel runs; if it fails locally, it will fail on Vercel too.

Also confirm `.env.local` is **not** tracked by git (`git status` should not list it) and that `.env.example` is up to date with every environment variable the app actually reads.

## Step 2: Push to GitHub

```bash
git init                                   # only if not already a git repo
git add .
git commit -m "Prepare Apex Technology for deployment"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

If the repository already exists and is tracked:

```bash
git add .
git commit -m "Prepare for production deployment"
git push origin main
```

Vercel deploys directly from a connected GitHub (or GitLab/Bitbucket) repository, so this step must be done before importing the project.

## Step 3: Import into Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and sign in (connect your GitHub account if this is your first project).
2. Select the `apex-technology` repository from the list (install/authorize the Vercel GitHub App for the repo/org if prompted).
3. On the **Configure Project** screen:
   - **Framework Preset**: Vercel auto-detects **Next.js** — leave it as is.
   - **Root Directory**: leave as `.` unless the app lives in a subfolder of the repo.
   - **Build Command**: default (`next build`) is correct — do not override unless you have a reason to.
   - **Output Directory**: default (leave blank/auto) — Next.js manages this itself.
4. Do **not** click Deploy yet — add environment variables first (Step 4).

## Step 4: Add Environment Variables

In the **Environment Variables** section of the import screen (or later under **Project Settings → Environment Variables**), add every variable your deployment needs. At minimum:

| Variable | Value | Environments |
|---|---|---|
| `NEXT_PUBLIC_APP_URL` | `https://yourdomain.com` (or the Vercel-provided URL initially) | Production, Preview, Development |
| `NEXT_PUBLIC_SITE_NAME` | `Apex Technology` | All |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | All |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key | All |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service role key | Production (and Preview only if previews need admin operations) |

Add any optional integrations you've enabled (`RESEND_API_KEY`, `EMAIL_FROM`, `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`, `PAYMONGO_SECRET_KEY`, `OPENAI_API_KEY`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_META_PIXEL_ID`) the same way.

**Important:**
- Never mark `SUPABASE_SERVICE_ROLE_KEY` or any secret key as available to the browser — only variables prefixed `NEXT_PUBLIC_` are exposed client-side, and this key must never carry that prefix.
- Consider using **separate Supabase projects** for Production vs. Preview deployments so preview builds (e.g., from pull requests) don't read/write real customer data.

## Step 5: Deploy

1. Click **Deploy**.
2. Vercel will run `npm install`, then `next build`, then deploy the output to its global edge network. This typically takes 1–3 minutes.
3. Once complete, Vercel gives you a `*.vercel.app` URL — open it and confirm the homepage loads.
4. From now on, every push to `main` triggers a new Production deployment automatically, and every pull request gets its own Preview deployment.

## Step 6: Configure Supabase URLs

Your deployment has a real URL now — Supabase needs to know about it so auth redirects work:

1. In the Supabase dashboard, go to **Authentication → URL Configuration**.
2. Set **Site URL** to your production domain (or the `*.vercel.app` URL if you haven't attached a custom domain yet).
3. Add to **Redirect URLs**:
   ```
   https://your-project.vercel.app/auth/callback
   https://yourdomain.com/auth/callback
   ```
4. Save. Test by registering a new account against the deployed URL and confirming the verification email redirects correctly instead of to `localhost`.

## Step 7: Custom Domain

1. In Vercel, go to **Project → Settings → Domains**.
2. Add your domain (e.g., `apextechnology.ph`) and any subdomains (`www.apextechnology.ph`).
3. Follow Vercel's instructions to update DNS at your registrar:
   - For an apex/root domain, add the **A record** Vercel provides (or use Vercel's nameservers if migrating DNS entirely).
   - For `www`, add a **CNAME record** pointing to `cname.vercel-dns.com`.
4. Wait for DNS propagation (Vercel shows a pending/verified status) — Vercel automatically provisions and renews an SSL certificate once the domain verifies.
5. Update `NEXT_PUBLIC_APP_URL` in Vercel's environment variables to the final custom domain and redeploy.
6. Repeat **Step 6** with the custom domain — add it to Supabase's Site URL and Redirect URLs, and remove the temporary `*.vercel.app` values once the custom domain is confirmed working (or keep both if you still use the Vercel URL for internal testing).

## Step 8: Production Verification Checklist

Immediately after deploying to the custom domain, manually verify:

- [ ] Homepage and all public pages (`/about`, `/services`, `/pricing`, `/portfolio`, `/blog`, `/faq`, `/contact`) load without errors.
- [ ] Contact form submits successfully and creates a row in `leads`.
- [ ] Registration creates an `auth.users` row plus matching `profiles`/`customers` rows.
- [ ] Email verification link redirects to the production domain, not `localhost` or the Vercel preview URL.
- [ ] Login, logout, and password reset all work end-to-end.
- [ ] Customer dashboard (`/dashboard`) loads and is scoped to the logged-in customer's own data only.
- [ ] Admin dashboard (`/admin`) is reachable only by staff roles; a plain customer account is redirected to `/forbidden`.
- [ ] File upload/download works against the correct storage buckets.
- [ ] HTTPS is enforced (no mixed-content warnings) and the SSL certificate is valid.
- [ ] `robots.txt` and `sitemap.xml` are reachable and reference the production domain.
- [ ] Error boundaries work as expected — visiting a non-existent route shows the custom 404 page, not a raw error.
- [ ] Environment variables are correctly scoped per environment (Production secrets aren't leaking into Preview, and vice versa).

Also run through [PRODUCTION_CHECKLIST.md](PRODUCTION_CHECKLIST.md) in full before announcing the launch.

## Step 9: Troubleshooting

| Symptom | Likely Cause | Fix |
|---|---|---|
| Build fails on Vercel but succeeds locally | Case-sensitive filesystem mismatch (Vercel's Linux builders are case-sensitive; Windows/macOS often aren't) | Check import paths and filenames match exact casing, e.g. `Button.tsx` vs `button.tsx` |
| Build fails with a type error only in CI | Local `tsconfig.tsbuildinfo`/`.next` cache hid a real error | Delete local caches and re-run `npm run type-check` to reproduce, then fix |
| App builds but shows demo data in production | Environment variables not set for the Production environment specifically (Vercel scopes vars per environment) | Re-check **Project Settings → Environment Variables**, confirm "Production" is checked for each Supabase variable, then redeploy |
| `500` error on pages that call Supabase | `SUPABASE_SERVICE_ROLE_KEY` missing/incorrect, or RLS is blocking an operation that assumed admin access | Check Vercel's function logs (**Deployments → \[deployment\] → Functions**) for the exact Supabase error |
| Auth redirect goes to the wrong domain | Supabase **Site URL**/**Redirect URLs** weren't updated for the new domain (Step 6) | Update Supabase Authentication settings and retest |
| Custom domain stuck on "Pending" | DNS records not yet propagated, or a conflicting record exists at the registrar | Double-check the exact A/CNAME values Vercel provided; propagation can take up to 24–48 hours |
| Mixed content / "Not Secure" warning | Hardcoded `http://` URLs somewhere (env var, `next.config.ts` `remotePatterns`, or a static asset link) | Search for hardcoded `http://` references and use `https://` or relative paths |
| Preview deployments fail with a Supabase error | Preview environment variables point at a project with stricter RLS/missing seed data, or aren't set at all for "Preview" scope | Ensure Preview environment variables are configured, ideally against a separate staging Supabase project |
| Deployment succeeds but old content still shows | Browser or CDN cache | Hard refresh, and confirm you're not relying on stale ISR data — check `revalidate` settings on any cached routes |
| `npm run build` runs out of memory on Vercel | Very large dependency graph or a memory leak in a build-time script | Contact Vercel support to increase the build machine size, or profile/optimize the build (rare for this project's current size) |
