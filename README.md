# Daftar Menu Kantin — Backend

Backend REST API untuk aplikasi **Daftar Menu Kantin**, dibangun menggunakan NestJS, Prisma ORM, PostgreSQL (Neon), autentikasi JWT, dan integrasi Groq AI untuk pembuatan draf menu otomatis.

## URL Production

- **Base URL API:** https://daftar-menu-kantin-backend.onrender.com
- **Endpoint Publik (`/menu`):** https://daftar-menu-kantin-backend.onrender.com/menu
- **Frontend Live:** https://daftar-menu-kantin-fe.onrender.com
- **Repository Frontend:** https://github.com/okdokie123/Daftar-Menu-Kantin

## Tech Stack

- **Framework:** NestJS (Node.js)
- **ORM & Database:** Prisma (`@prisma/adapter-pg`) + Neon PostgreSQL (branch `production`)
- **AI Integration:** Groq API (`openai/gpt-oss-20b`)
- **Auth:** JWT (`ADMIN_USERNAME` & `ADMIN_PASSWORD`)
- **Hosting:** Render (Web Service)

## Konfigurasi Environment Variables

Salin `.env.example` menjadi `.env` untuk pengembangan lokal, atau atur variabel berikut di dashboard **Render → Environment** (jangan pernah men-commit file `.env`):

| Variabel | Keterangan | Contoh Nilai |
| :--- | :--- | :--- |
| `DATABASE_URL` | Connection string PostgreSQL (Neon, `sslmode=require`) | `postgresql://user:pass@host/neondb?sslmode=require` |
| `GROQ_API_KEY` | API key dari akun Groq | `gsk_...` |
| `GROQ_MODEL` | Model LLM yang digunakan | `openai/gpt-oss-20b` |
| `JWT_SECRET` | Kunci rahasia untuk menandatangani token JWT | *(teks acak minimal 32 karakter)* |
| `ADMIN_USERNAME` | Username login pengelola | `admin` |
| `ADMIN_PASSWORD` | Password login pengelola | *(password aman)* |
| `CORS_ORIGIN` | Origin frontend yang diizinkan (tanpa `/` di akhir) | `https://daftar-menu-kantin-fe.onrender.com` |

> **Catatan:** `PORT` tidak perlu ditambahkan di Render karena otomatis disediakan oleh platform.

## Menjalankan Secara Lokal

```bash
npm ci
npx prisma migrate dev
npm run start:dev
```

## Konfigurasi Deploy (Render Web Service)

- **Build Command:** `npm ci && npm run build`
- **Start Command:** `npx prisma migrate deploy && npm run start:prod`
