---

## Dokumentasi Tugas 14 (Deployment Aplikasi Web Full-Stack)

Aplikasi **GearVault** (`gearvault-fullstack`) telah berhasil di-deploy ke lingkungan *production* sehingga dapat diakses secara publik melalui internet.

### Tautan Aplikasi Live
* **Frontend (Vercel):** https://gearvault-fullstack.vercel.app
* **Backend API (Railway):** https://gearvault-backend-production.up.railway.app

### Arsitektur Deployment
* **Frontend:** React + Vite + Tailwind CSS di-deploy ke **Vercel** (auto-deploy dari branch `main`).
* **Backend:** NestJS + Prisma ORM di-deploy ke **Railway** dengan status layanan `Online`.
* **Database:** PostgreSQL di-host pada **Supabase**.
* **AI Provider:** Google Gemini API (`@google/generative-ai`) dipanggil secara aman dari sisi backend.

### Konfigurasi Environment Variables
Seluruh rahasia dan alamat layanan dikonfigurasi melalui *Environment Variables* platform (tidak di-commit ke repository):

* **Railway (Backend):**
  * `DATABASE_URL`
  * `DIRECT_URL`
  * `JWT_SECRET`
  * `GEMINI_API_KEY`
  * `GEMINI_MODEL`
  * `FRONTEND_URL` (`https://gearvault-fullstack.vercel.app` untuk konfigurasi CORS)
* **Vercel (Frontend):**
  * `VITE_API_URL` (`https://gearvault-backend-production.up.railway.app`)

### Bukti Deployment & Pengujian Live (Screenshot)

1. **Deployment Frontend di Vercel (`Ready` — Production)**
   ![Deployment Vercel Frontend](docs/screenshots/Tugas14/00a-deploy-vercel-frontend.png)

2. **Deployment Backend & Environment Variables di Railway (`Online`)**
   ![Deployment Railway Backend](docs/screenshots/Tugas14/00b-deploy-railway-backend-env.png)

3. **Dashboard Awal Setelah Login (3 Item, Rp 54.000.000)**
   ![Dashboard Awal](docs/screenshots/Tugas14/01-dashboard-awal.png)

4. **Pengujian Fitur Asisten Draf AI (*Human-in-the-Loop*)**
   ![AI Draft Terisi](docs/screenshots/Tugas14/02-ai-draft-terisi.png)

5. **Pengujian Tambah Data Gear (`POST /gear` — menjadi 4 Item)**
   ![Create Gear Berhasil](docs/screenshots/Tugas14/03-create-gear-berhasil.png)

6. **Pengujian Hapus Data Gear (`DELETE /gear/:id` — kembali 3 Item)**
   ![Delete Gear Berhasil](docs/screenshots/Tugas14/04-delete-gear-berhasil.png)
