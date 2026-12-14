# Story — "Semua Orang Ditawari Film yang Sama"

**Perusahaan:** Layarku, startup streaming film (katalog ±4.000 judul, terutama film lisensi lama + film indie).
**Kamu:** Engineer di squad "Discovery" yang bertanggung jawab atas halaman beranda.

## Situasi

Halaman beranda Layarku punya baris "Populer Minggu Ini", dan isinya **sama untuk semua pengguna**. Data internal menunjukkan:
- 70% pemutaran berasal dari 5% judul teratas. Sisa katalog yang dibayar lisensinya jarang ditonton.
- Pengguna yang tidak menemukan tontonan dalam 2 sesi pertama punya peluang **cancel langganan 3×** lebih tinggi.
- Tim konten mengeluh: film indie bagus "tenggelam".

Mbak Nadia, Product Manager:

> "Aku mau baris baru 'Untuk Kamu', isinya 10 film yang dipersonalisasi. Tapi sebelum A/B test ke user beneran, aku butuh bukti offline bahwa ini lebih baik dari 'Populer'. Engineering juga minta: jangan bikin homepage jadi lambat."

Lalu ada masalah lain dari tim Growth:

> "Tiap hari ada ratusan user baru yang belum nonton apa-apa. Mereka mau dikasih apa? Kita punya onboarding pilih 3 genre favorit sih."

## Kendala

- Interaksi yang tersedia: rating 1–5 dari pengguna (explicit feedback) beserta timestamp.
- Homepage harus render < 200 ms; bagian rekomendasi dapat jatah **< 50 ms**.
- Film yang sudah ditonton/di-rating tidak boleh direkomendasikan lagi.
- Tim konten ingin katalog lebih banyak terekspos, bukan cuma blockbuster.

## Urgensi

Slot A/B test berikutnya dibuka **4 minggu lagi**. Kalau squad Discovery tidak siap, slot dipakai squad lain dan baru tersedia kuartal depan.
