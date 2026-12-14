# Story — "Model yang Hanya Hidup di Notebook"

**Perusahaan:** Belanjaku (lanjutan dari case 04).
**Kamu:** ML engineer yang modelnya di case 04 sudah disetujui untuk dipakai.

## Situasi

Model sentimen dari case 04 disetujui. Sekarang ia harus melayani dashboard CX dan antrean CS **24/7**.

Ini bukan pertama kalinya Belanjaku mencoba "ML di produksi". Tahun lalu tim lain membuat model kategori produk:
- Model ditaruh di VM sebagai file `model_final_v2_FIX.pkl`. Tidak ada yang tahu data mana dan kode versi mana yang menghasilkannya.
- Saat engineer pembuatnya resign, **tidak ada yang bisa melatih ulang** dengan hasil yang sama.
- Setelah kampanye Ramadan, gaya bahasa pengguna bergeser (slang baru, promo baru). Akurasi turun diam-diam selama **2 bulan** tanpa ada yang sadar, sampai tim CX protes karena antrean CS penuh ulasan positif yang salah label.

Pak Andre, Head of Engineering:

> "Kali ini aturannya jelas. Model harus bisa dibangun ulang dari nol dengan satu perintah. Setiap prediksi harus tahu versi model mana yang membuatnya. Kita harus tahu kalau model mulai ngaco **sebelum** user komplain. Dan kalau versi baru bermasalah, rollback harus bisa dalam 5 menit."

Tim CX juga punya permintaan:

> "Dashboard kami narik ribuan ulasan tiap 5 menit. Jangan sampai API-nya tumbang pas kampanye."

## Kendala

- Infrastruktur: container di server CPU (2 vCPU, 4 GB RAM per instance).
- Ulasan bisa mengandung data pribadi (nomor HP, nama). Log harus memperhatikan ini.
- Label baru (ground truth) hanya datang dari sampel yang dibaca tim CX, ±200 ulasan/minggu, dan terlambat.

## Urgensi

Kampanye "Pesta Kuliner Nusantara" (traffic 3×) dimulai **2 minggu lagi**. Service harus live dan termonitor sebelum itu.
