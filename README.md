---

## Dokumentasi Tugas 11 (Autentikasi JWT & Keamanan Dasar)

### Implementasi Keamanan & Autentikasi
Untuk mengamankan akses pengelolaan inventaris **GearVault**, diterapkan lapisan autentikasi dan keamanan dasar pada backend **NestJS** dan frontend **React**:

* **Password Hashing (`bcrypt`)**: Password pengguna di-hash menggunakan `bcrypt` sebelum disimpan ke database PostgreSQL melalui Prisma sehingga tidak pernah tersimpan dalam bentuk *plaintext*.
* **Autentikasi JWT (`@nestjs/jwt` & `passport-jwt`)**: Menyediakan endpoint `POST /auth/register` dan `POST /auth/login` yang menghasilkan `accessToken` (JWT) untuk sesi pengguna.
* **Proteksi Endpoint CRUD (`JwtAuthGuard`)**: Seluruh rute `/gear` (`GET`, `POST`, `PATCH`, `DELETE`) dilindungi oleh `JwtAuthGuard`. Permintaan tanpa token yang valid akan ditolak dengan status `401 Unauthorized`.
* **HTTP Security Headers (`helmet`)**: Menambahkan header keamanan HTTP standar (seperti `X-Content-Type-Options`, `X-Frame-Options`, dan `Content-Security-Policy`) untuk mencegah serangan umum pada browser.
* **Rate Limiting (`@nestjs/throttler`)**: Membatasi frekuensi permintaan API (termasuk pembatasan percobaan login berulang) untuk mencegah *brute-force* dan spam dengan respons `429 Too Many Requests`.
* **Integrasi Frontend (`React`)**: Menambahkan halaman Login & Register (`AuthForm.jsx`), penyimpanan sesi di `localStorage`, serta penyertaan header `Authorization: Bearer <token>` pada setiap permintaan API CRUD.

### Daftar Endpoint Autentikasi
* `POST /auth/register` — Mendaftarkan akun pengguna baru.
* `POST /auth/login` — Autentikasi pengguna dan menghasilkan `accessToken`.
* 
