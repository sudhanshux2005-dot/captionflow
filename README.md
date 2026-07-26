# CaptionFlow

A working Hinglish/Hindi/English AI-captioning app for short-form creators:
upload a video, generate word-level captions, edit them in a live-preview
editor, and pay for more usage via UPI QR — first 2 minutes free.

## What's real here

- **Marketing landing page** (`/`) — animated hero, features, pricing, FAQ.
- **Auth** — signup, login, logout, forgot/reset password, email
  verification, session persists across refresh (Supabase Auth).
- **Upload** — drag & drop or click, real progress bar, format/size
  validation, stored in a private Supabase Storage bucket.
- **Transcription** — `/api/transcribe` sends the video to Groq's Whisper
  API and stores word-level timestamps.
- **Caption editor** (`/dashboard/editor/[id]`) — video preview with live
  word highlighting, click-to-seek, inline word/timing edits, save.
- **Subscriptions & quota** — Free (2 min lifetime) / Starter / Editor / Pro,
  enforced server-side before every transcription.
- **Payments** — dynamically generated UPI QR code (configurable payee),
  user submits a UTR reference, goes into an admin approval queue.
- **Admin dashboard** (`/admin`) — stats, pending payments, approve/reject.

## Setup

### 1. Create a Supabase project

At supabase.com, create a project, then:

- Go to **SQL Editor** and run everything in `supabase/schema.sql`. This
  creates all tables, RLS policies, the private `videos` storage bucket, and
  a trigger that auto-provisions new signups onto the free plan.
- Go to **Settings → API** and copy your Project URL, `anon` public key, and
  `service_role` secret key.
- To make yourself an admin: after signing up once through the app, run in
  the SQL editor:
  ```sql
  update public.profiles set role = 'admin' where email = 'you@example.com';
  ```

### 2. Get a Groq API key

Free at console.groq.com — used for Whisper transcription (fast, cheap,
OpenAI-compatible).

> **Honest caveat on Hinglish accuracy**: Whisper's default behavior for
> Hindi audio is to write Devanagari script, not Roman "Hinglish" text. The
> prompt in `lib/transcribe.ts` nudges it toward Romanized output, which
> helps but isn't guaranteed on every clip — test it against a few of your
> own sample videos before relying on it, and treat this as a beta-quality
> starting point rather than a finished, tuned pipeline.

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
`SUPABASE_SERVICE_ROLE_KEY`, `GROQ_API_KEY`. The UPI fields already default
to the number from the brief (`8920859568`) — swap in a real UPI ID
(`UPI_PAYEE_VPA`) whenever you have one, no code changes needed.

### 4. Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Sign up, upload a short test video, click
**Generate captions**, then open the editor.

## What's intentionally not built yet

This is a real, working core loop — not the entire 20-point spec from
earlier drafts. Left for a follow-up pass, once the core loop above is
confirmed working end-to-end for you:

- Transactional emails (verification/reset are handled by Supabase's own
  emails already; subscription-expiry and payment-received emails are not)
- Split/merge/undo in the caption editor (currently: edit text, retime,
  delete — the core editing loop, not the full timeline toolset)
- Style presets, 4K export, burned-in video rendering pipeline
- Automatic monthly renewal / expiry sweep (currently: 30 days from
  approval, checked at transcribe-time; no cron job resets usage yet)
- Rate limiting, audit logs, analytics dashboard

## Structure

```
app/
  page.tsx                     — marketing landing page
  login/, signup/, forgot-password/, reset-password/, auth/callback/
  dashboard/                   — upload + video list + usage
  dashboard/editor/[id]/       — caption editor
  pricing/                     — real UPI payment flow
  admin/                       — admin dashboard
  api/
    upload/sign, upload/complete
    transcribe
    captions/[videoId]
    payments/qr, payments/submit
    admin/payments/[id]
components/                    — landing page sections + app UI
lib/
  supabase/                    — browser/server/admin clients
  actions/auth.ts              — Server Actions for auth
  plans.ts, transcribe.ts, qr.ts
supabase/schema.sql             — run this in Supabase's SQL editor
middleware.ts                  — session refresh + route protection
```
