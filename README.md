# LokalSichtbar – Website für lokales SEO-Dienstleistungsgeschäft

Next.js (App Router, TypeScript) + Tailwind CSS + Supabase + Cal.com Embed.

## Seitenstruktur

- `/` – Startseite mit Hero, Leistungspakete-Kacheln, Vertrauensabschnitt
- `/leistungen` – Übersicht aller Leistungspakete
- `/leistungen/[slug]` – Detailseite pro Paket inkl. Cal.com-Buchung (Popup + Inline-Embed)
- `/kontakt` – Kontaktformular → speichert in `contact_submissions`
- `/onboarding` – Formular für neue Kunden (Google-Business-Daten) → speichert in `client_onboarding`
- `/ueber-mich` – Über mich + Referenzprojekt

## 1. Setup

```bash
npm install
cp .env.local.example .env.local
```

`.env.local` ausfüllen (siehe unten). Danach:

```bash
npm run dev
```

## 2. Supabase einrichten

1. Projekt unter [supabase.com](https://supabase.com) anlegen (falls noch nicht vorhanden).
2. **SQL Editor** öffnen → Inhalt von [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql) einfügen → **Run**.
   - Erstellt die Tabellen `contact_submissions` und `client_onboarding`.
   - Aktiviert Row Level Security **ohne** Policies für anon/authenticated → die Tabellen sind über die öffentliche API nicht lesbar/schreibbar.
   - Erstellt den privaten Storage-Bucket `onboarding-uploads` für Logo-/Foto-Uploads.
3. **Project Settings → API** öffnen und in `.env.local` eintragen:
   - `SUPABASE_URL` = Project URL
   - `SUPABASE_SERVICE_ROLE_KEY` = `service_role` Secret Key (**niemals** mit `NEXT_PUBLIC_` Prefix versehen oder ins Frontend einbauen!)
4. Einträge ansehen: **Table Editor** im Supabase-Dashboard → `contact_submissions` bzw. `client_onboarding`. Den Status eines Onboarding-Eintrags kannst du dort direkt in der Spalte `status` manuell auf `in Bearbeitung` oder `fertig` setzen.

Der `service_role` Key wird ausschließlich serverseitig in Server Actions verwendet (`src/lib/supabase/server.ts`, per `server-only` Paket geschützt) und umgeht RLS – das ist beabsichtigt und der einzige Weg, wie Formulardaten überhaupt gespeichert werden können.

## 3. Cal.com einrichten

In `.env.local`:

```
NEXT_PUBLIC_CALCOM_USERNAME=dein-cal-username
NEXT_PUBLIC_CALCOM_DEFAULT_EVENT_SLUG=kostenlose-analyse
```

Der Event-Slug ist der Teil der URL nach deinem Benutzernamen, z. B. bei
`cal.com/mustername/kostenlose-analyse` wäre `mustername` der Username und
`kostenlose-analyse` der Slug.

Optional: Jedes Leistungspaket in [`src/lib/content/packages.ts`](src/lib/content/packages.ts)
kann über das Feld `calEventSlug` einen eigenen Termin-Typ bekommen (z. B. wenn
du für jedes Paket ein separates Cal.com-Event anlegen willst).

## 4. Inhalte anpassen

- **Leistungspakete** (Titel, Beschreibung, Preis): [`src/lib/content/packages.ts`](src/lib/content/packages.ts)
- **Akzentfarbe / Design-Tokens**: [`src/app/globals.css`](src/app/globals.css) (`--accent`, `--accent-soft`, ...)
- **Über-mich-Text & Referenzprojekt**: [`src/app/ueber-mich/page.tsx`](src/app/ueber-mich/page.tsx)
- **Navigation**: [`src/components/Header.tsx`](src/components/Header.tsx)

## 5. Build & Deploy

```bash
npm run build
npm run start
```

Beim Deployment (z. B. Vercel) die Umgebungsvariablen aus `.env.local` als
Environment Variables im Hosting-Dashboard eintragen – `.env.local` selbst wird
nicht committet (siehe `.gitignore`).
