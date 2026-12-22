---

## Dokumentasi Tugas 13 (Integrasi AI Berbasis API & Keamanan LLM)

### Implementasi Asisten Draf AI (`Human-in-the-Loop`)

Aplikasi **GearVault** diperluas dengan fitur **Asisten Draf AI** yang terintegrasi dengan **Google Gemini API** (`gemini-3.8-flash`) pada backend **NestJS** dan frontend **React**:

* **Proteksi Endpoint (`JwtAuthGuard`):** Endpoint `POST /ai/parse-gear` dilindungi oleh JWT Guard sehingga hanya pengguna terautentikasi yang dapat memanggil API AI. Permintaan tanpa token valid ditolak dengan status `401 Unauthorized`.
* **Isolasi Rahasia (*Secret Management*):** `GEMINI_API_KEY` dan `GEMINI_MODEL` disimpan di `gearvault-backend/.env` dan dibaca melalui `ConfigService` di backend (tidak pernah terekspos ke frontend).
* **Pertahanan *Prompt Injection*:** Input pengguna dibungkus tag `<user_input>...</user_input>` dengan `system_instruction` ketat. Output model tetap divalidasi ulang melalui `normalizeGearDraft()` (`ai.normalizer.ts`) sehingga respons tidak valid atau upaya *injection* dikembalikan sebagai nilai *fallback* aman (`Unknown`, `UNKNOWN`, `Used`).
* **Arsitektur *Human-in-the-Loop*:** Hasil ekstraksi AI tidak langsung ditulis ke database, melainkan hanya mengisi *form* **Tambah Koleksi Gear** sebagai draf agar pengguna memeriksa dan mengklik tombol **Tambah** secara sadar.
* **Penanganan Error Provider (`503 Service Unavailable`):** Saat API key tidak valid atau provider AI mengalami gangguan, backend menangkap error dan mengembalikan respons `503` dengan pesan informatif tanpa membuat server *crash*.

### Daftar Endpoint AI

* `POST /ai/parse-gear` — Mengekstrak deskripsi peralatan bebas menjadi draf JSON terstruktur (`name`, `category`, `serialNumber`, `price`, `condition`). Memerlukan header `Authorization: Bearer <token>`.

### Bukti Pengujian (Screenshot)

1. **Sukses Ekstraksi Draf AI (*Human-in-the-Loop*)**

   ![Sukses Draf AI](docs/screenshots/Tugas13/tugas13-ai-draft-success.png)

2. **Proteksi Endpoint Tanpa Token (`401 Unauthorized`)**

   ![Error 401 Tanpa Token](docs/screenshots/Tugas13/tugas13-ai-401-unauthorized.png)

3. **Penanganan Error Provider / API Key (`503 Service Unavailable`)**

   ![Error 503 Provider AI](docs/screenshots/Tugas13/tugas13-ai-key-error-503.png)

4. **Pertahanan *Prompt Injection* melalui Normalizer**

   ![Uji Prompt Injection](docs/screenshots/Tugas13/tugas13-ai-prompt-injection.png)

