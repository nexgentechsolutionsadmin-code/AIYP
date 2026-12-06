# All India Youth Party (AIYP) — Official Public & Membership Portal

Official web platform for the **All India Youth Party (AIYP)** featuring multilingual support across 11 Indian languages, Supabase Email OTP authentication, member registration with passport-photo cropping, interactive 3D digital membership ID cards (PNG / JPG / PDF / Print export with QR & barcode), and an Admin Control Center.

## Pages

- `index.html` — Public homepage (principles, leadership, 8 ideologies, announcements, membership CTA)
- `register.html` — New member registration & profile edit form with photo cropper and inline Email OTP verification
- `login.html` — Returning member Email OTP login
- `card.html` — Member profile dashboard & 3D digital ID card viewer/exporter
- `admin.html` — Admin Control Center (site images manager, branding/announcements, members directory, CSV export)

## Setup Instructions

### 1. Configure Supabase

1. Open your Supabase project's **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql).
   This creates:
   - `public.admin_users`, `public.site_settings`, and `public.members` tables with Row-Level Security (RLS)
   - Automatic `AIYP-<STATE>-<SEQ>` member ID generation trigger
   - `site-images` (public) and `member-photos` (private) storage buckets and policies
2. Create an admin account in **Authentication > Users** (email/password) and update the email in [`supabase/admin-setup.sql`](supabase/admin-setup.sql), then run it in the **SQL Editor**.
3. Ensure **Email** auth provider (Email OTP) is enabled in **Authentication > Providers**.
4. **Configure Custom SMTP (Brevo or Resend) for Email OTPs**:
   - Never place SMTP keys or API keys in frontend `.js` files; configure them inside **Supabase Dashboard → Authentication → Emails (SMTP Settings)** so credentials remain encrypted on the server.
   - **Brevo (recommended if you do not have a custom domain):**
     - Verify your sender email in Brevo (**Senders, Domains & IPs → Senders**), then copy your **SMTP Login** and **SMTP Key** from **SMTP & API → SMTP**.
     - **Host:** `smtp-relay.brevo.com` | **Port:** `587` | **Username:** Brevo SMTP Login (`...@smtp-brevo.com`) | **Password:** Brevo SMTP Key (`xsmtpsib-...`) | **Sender email:** your verified Gmail/email.
   - **Resend (requires a verified custom domain for public recipients):**
     - **Host:** `smtp.resend.com` | **Port:** `465` | **Username:** `resend` | **Password:** Resend API key (`re_...`) | **Sender email:** address on your verified domain (or `onboarding@resend.dev` when testing only to your own Resend account email).
   - Open **Authentication → Email Templates** (`Magic Link` and `Confirm signup`) and ensure the template body includes `{{ .Token }}` so members receive their **6-digit verification code**.
   - Open **Authentication → URL Configuration** and add your site URL (e.g., `http://localhost:8000`) to **Site URL** and **Redirect URLs**.
5. Copy [`.env.example`](.env.example) to `.env` and set `SUPABASE_URL` and `SUPABASE_ANON_KEY` (keep `.env` out of version control; `.gitignore` already excludes it).

### 2. Run Locally Over HTTP

> **Important:** Always run the included server (`node dev-server.js` / `npm start`) rather than opening HTML files directly with `file://` or a generic static server. `dev-server.js` loads `.env`, injects runtime config safely via `/env.js`, blocks public HTTP access to `/.env` and `/supabase/*`, and avoids browser CORS restrictions on `<canvas>` exports (`html2canvas` / `toDataURL`).

```bash
npm start
```

Or directly with Node.js:

```bash
node dev-server.js
```

Then open `http://localhost:8000`.

### 3. Deploy to Vercel

- `vercel.json` serves all static HTML/CSS/JS/assets directly from Vercel's CDN with clean URLs (`/register`, `/login`, `/card`, `/admin`) and rewrites `/env.js` to the serverless function `api/env.js`.
- `.vercelignore` prevents `.env`, `supabase/`, and `dev-server.js` from being exposed on Vercel.
- In **Vercel Project Settings → Environment Variables**, add `SUPABASE_URL` and `SUPABASE_ANON_KEY`, then deploy.
- In **Supabase → Authentication → URL Configuration**, add your Vercel URL (e.g., `https://allindiayouthparty.vercel.app`) to **Site URL** and **Redirect URLs**.
