# R. Hari Setiawan — Portfolio

Personal portfolio website built with Next.js 16 (App Router), React 19, Tailwind CSS v4, and Vercel Blob.

## Features

- **Bilingual (ID / EN)** — toggle bahasa Indonesia / English di navbar, tersimpan di `localStorage`.
- **Dark / Light mode** — toggle di navbar dengan deteksi `prefers-color-scheme`.
- **Admin panel** — `/admin` untuk mengubah profil, statistik, kompetensi, pengalaman, pendidikan, proyek, lifestyle, kontak, dan footer kapan saja tanpa redeploy.
- **Pluggable storage**:
  - Lokal/dev: konten ditulis ke `data/content.json` di filesystem.
  - Produksi (Vercel): konten dibaca/ditulis ke **Vercel Blob** bila env `BLOB_READ_WRITE_TOKEN` di-set.
- **Type-safe content schema** di `src/lib/content/types.ts`.

## Getting Started

```bash
npm install
cp .env.example .env.local
# Edit .env.local — minimal ADMIN_PASSWORD dan SESSION_SECRET
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Admin di [http://localhost:3000/admin](http://localhost:3000/admin).

## Environment Variables

| Name | Required | Description |
| --- | --- | --- |
| `ADMIN_PASSWORD` | yes (admin) | Password untuk login `/admin`. |
| `SESSION_SECRET` | recommended | Secret untuk menandatangani session cookie (HMAC SHA-256). 32+ karakter random. Generate dengan `openssl rand -hex 32`. |
| `BLOB_READ_WRITE_TOKEN` | prod only | Token Vercel Blob. Bila di-set, konten tersimpan di Blob (persisten di serverless). Tanpa ini, konten dibaca/ditulis ke filesystem (`data/content.json`). |

## Content Storage

Default content disimpan dalam `data/content.json`. File ini juga menjadi seed/fallback.

- **Local development**: setiap perubahan via admin akan langsung menulis ke `data/content.json`. Anda bisa commit file tersebut untuk versi kontrol.
- **Vercel (production)**:
  1. Di Vercel dashboard, buka project → Storage → Connect Blob Store.
  2. Vercel otomatis mengisi `BLOB_READ_WRITE_TOKEN` di Environment Variables.
  3. Set `ADMIN_PASSWORD` dan `SESSION_SECRET` di Environment Variables.
  4. Deploy. Edit konten via `/admin` — perubahan langsung disimpan ke Blob tanpa redeploy.

> Catatan: Vercel filesystem read-only setelah build, jadi `data/content.json` di production hanya digunakan sebagai seed pertama bila Blob belum berisi data.

## Scripts

```bash
npm run dev      # dev server
npm run build    # production build
npm run start    # serve production build
npm run lint     # eslint
```

## Project Structure

```
src/
  app/
    page.tsx             # halaman publik
    layout.tsx           # root layout + providers
    globals.css          # Tailwind v4 theme tokens
    admin/
      page.tsx           # dashboard admin
      layout.tsx
      actions.ts         # server actions (save/add/remove)
      components.tsx     # form UI primitives
      login/page.tsx     # halaman login
  components/site/       # public-facing components
    HomeView.tsx         # render utama halaman
    ThemeToggle.tsx
    LocaleToggle.tsx
  lib/
    auth.ts              # HMAC cookie auth
    icons.tsx            # icon registry
    content/
      types.ts           # schema konten
      storage.ts         # storage abstraction (file + Vercel Blob)
    i18n/
      LocaleProvider.tsx
      dictionaries.ts    # UI strings ID/EN
    theme/
      ThemeProvider.tsx
data/
  content.json           # seed/local content store
```

## Deploy on Vercel

1. Push branch ke GitHub.
2. Import repo di Vercel.
3. Tambahkan Environment Variables: `ADMIN_PASSWORD`, `SESSION_SECRET` (dan `BLOB_READ_WRITE_TOKEN` setelah connect Blob Store).
4. Deploy.

## License

Personal portfolio. © R. Hari Setiawan.
