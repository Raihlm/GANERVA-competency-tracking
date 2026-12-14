# Konteks & Tujuan Repository

Repository ini adalah workspace belajar mandiri dari nol (from scratch) untuk membangun pemahaman fundamental yang kuat dan langsung bisa diterapkan pada masalah nyata (real-world problem)—bukan sekadar latihan soal algoritma sintetis ala competitive programming/LeetCode.

Fokus utama pembelajaran mencakup tiga learning path:
1. `software-engineering`
2. `machine-learning`
3. `cybersecurity`

## Aturan Utama Alur Belajar (Human-First, AI-Review)
1. **Penyelesaian mandiri terlebih dahulu:** Setiap case dirancang agar saya kerjakan dan selesaikan sendiri tanpa bantuan generasi kode dari AI pada tahap awal.
2. **Peran AI setelah percobaan selesai:** AI digunakan untuk:
   - Mereview solusi, arsitektur, kualitas kode, keamanan, atau pendekatan teknis yang sudah saya buat.
   - Menunjukkan *edge cases*, *bottleneck*, *trade-off*, dan celah yang terlewat.
   - Memberikan contoh implementasi referensi dan pelajaran/insight fundamental setelah saya mencoba menyelesaikan masalahnya terlebih dahulu.
3. **Orientasi masalah nyata:** Setiap case harus berangkat dari skenario dunia nyata, kebutuhan bisnis/sistem yang masuk akal, kendala teknis, dan urgensi implementasi—bukan teka-teki abstrak tanpa konteks sistem.

## Cakupan Path `software-engineering`
Path ini bertujuan membangun penguasaan menyeluruh dari fundamental hingga implementasi sistem, mencakup:
- **Syntax, struktur bahasa, & ekosistem coding:** TypeScript, JavaScript, Go, Python, Rust, serta React (dan komponen frontend/backend yang relevan).
- **System Design & Arsitektur:** Pemodelan sistem, *data flow*, *scalability*, *reliability*, *caching*, *queue/event-driven*, *database design* (SQL/NoSQL, indexing, transaksi), API design, dan *trade-off* arsitektur.
- **Pilar fundamental tambahan yang wajib dicakup:**
  - *Networking & Protocols* (HTTP/HTTPS, DNS, TCP/UDP, WebSockets, gRPC, load balancing, reverse proxy).
  - *Storage, State & Concurrency* (race condition, locking, idempotency, consistency models, ACID vs BASE).
  - *Testing, Debugging & Observability* (unit/integration test, logging, metrics, tracing, error handling).
  - *Build, Tooling & Deployment Basics* (package/dependency management, containerization, CI/CD dasar, environment configuration).

## Cakupan Path `machine-learning`
- Fundamental data, *feature engineering*, pelatihan/evaluasi model, *error analysis*, *deployment/inference* dasar, dan penanganan masalah data nyata (imbalanced data, drift, latency, reproducibility).

## Cakupan Path `cybersecurity`
- *Threat modeling*, kerentanan umum dan cara mitigasi (auth/session, injection, access control, cryptography dasar, hardening konfigurasi, logging/deteksi anomali) dalam konteks aplikasi dan infrastruktur nyata.

## Struktur Folder & Standar Konten per Case
Setiap learning path dipecah ke dalam subfolder bertema dengan format penamaan konsisten, misalnya:
`<path>/case-XX-<nama-tema>/` (contoh: `software-engineering/case-01-rate-limiter-idempotency/`).

Di dalam setiap subfolder case, siapkan dokumen dan artefak yang terstruktur, minimal mencakup:
- `story.md`: Latar belakang cerita, konteks organisasi/produk, situasi masalah yang muncul, kendala teknis/operasional, dan urgensi penyelesaian.
- `problem.md` (atau bagian spesifikasi masalah di dalam folder): Tujuan fungsional & non-fungsional, input/output atau kontrak sistem, *constraints*, *edge cases*, kriteria selesai (*acceptance criteria*), serta petunjuk bahasa/stack yang relevan tanpa membocorkan solusi akhir.
- Struktur folder/file awal (*starter skeleton* bila diperlukan) yang bersih agar saya bisa langsung mulai menulis kode sendiri.
- Panduan *review & debrief* (disiapkan atau digunakan saat sesi review setelah saya submit/menunjukkan hasil kerja) yang berisi poin evaluasi, *common pitfalls*, contoh solusi pembanding, dan ringkasan prinsip utama.

## Cara Menghasilkan Konten
- Saat diminta membuat case atau struktur subfolder, hasilkan konten yang spesifik, realistis, bertingkat kesulitannya, dan terhubung dengan konteks sistem nyata.
- Jangan langsung memberikan solusi lengkap secara cuma-cuma saat membuat spesifikasi case; fokuskan pada kejelasan cerita, batas masalah, dan kriteria keberhasilan agar proses belajar mandiri tetap berjalan.
- Berikan contoh solusi, analisis mendalam, dan pelajaran kunci hanya ketika diminta pada tahap review/pembahasan setelah percobaan penyelesaian dilakukan.

## Kondisi Repo Saat Ini (catatan untuk AI)
- Folder path yang sudah ada memakai huruf besar: `SOFTWARE-ENGINEERING/`, `MACHINE-LEARNING/`, `CYBERSECURITY/`. Case baru dibuat di dalam folder tersebut dengan format `case-XX-<nama-tema>/`; jangan rename folder/case lama tanpa diminta.
- Case yang sudah ada: `SOFTWARE-ENGINEERING/CASE1-MERN_APP-fullstack/` (task board CRUD ala Notion, sedang dikerjakan; cerita di `STORY.MD`) dan `SOFTWARE-ENGINEERING/CASE2/` (masih kosong). `MACHINE-LEARNING/pemanasan.ipynb` adalah notebook pemanasan.
- Saat mereview kode saya, jangan mengubah/menulis ulang solusi saya kecuali diminta; berikan temuan dan saran.
