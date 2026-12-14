# Story — "Satu dari Lima Ratus"

**Perusahaan:** BayarIn, payment gateway yang memproses transaksi kartu kredit untuk ±3.000 merchant online.
**Kamu:** Engineer di tim Risk, ditugaskan memperbaiki sistem deteksi fraud.

## Situasi

Sistem anti-fraud BayarIn saat ini adalah sekumpulan aturan (rules) yang ditulis tangan selama 4 tahun:
- Blokir kalau nominal > batas tertentu.
- Blokir kalau transaksi ke-5 dalam 10 menit.
- ...dan 60-an aturan lain yang tidak ada yang berani hapus.

Masalah datang dari dua sisi sekaligus:

1. **Chargeback naik.** Card network mengirim surat peringatan: kalau rasio fraud BayarIn tidak turun dalam 2 kuartal, mereka kena program monitoring dengan denda per transaksi.
2. **Merchant marah.** Merchant fashion terbesar mengeluh 3% transaksi pelanggan setianya diblokir. Mereka mengancam pindah ke kompetitor.

Tim Fraud Ops (4 analis) bisa **me-review manual maksimal ±300 transaksi per hari**. Lebih dari itu, antrean menumpuk dan transaksi yang ditahan terlalu lama otomatis dibatalkan, jadi pelanggan baik pun kabur.

Pak Dimas, VP Risk:

> "Fraud itu cuma 0,2% transaksi. Kalau ada yang bilang modelnya akurasi 99,8%, saya pecat. Saya butuh sistem yang memutuskan tiga hal: loloskan, tahan untuk review, atau blokir, dan saya mau tahu berapa uang yang kita selamatkan."

## Kendala

- Fitur transaksi sudah dianonimkan oleh tim compliance (hasil PCA). Kamu **tidak tahu arti** sebagian besar kolom.
- Keputusan harus diambil **real-time** saat checkout.
- Pola fraud bergeser: fraudster beradaptasi setelah aturan baru dipasang.

## Urgensi

Laporan ke card network jatuh tempo **akhir kuartal (6 minggu)**. Pak Dimas ingin pilot berjalan sebelum itu.
