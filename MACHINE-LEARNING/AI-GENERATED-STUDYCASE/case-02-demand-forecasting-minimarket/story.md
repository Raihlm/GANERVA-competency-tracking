# Story — "Rak Kosong, Gudang Penuh"

**Perusahaan:** Warung Kita, jaringan 10 minimarket di Jabodetabek dengan 50 SKU barang kebutuhan harian yang paling laku.
**Kamu:** Analis data yang baru dipindah dari tim BI ke tim Supply Chain.

## Situasi

Setiap Senin pagi, Pak Joko (Procurement Lead) membuat purchase order untuk tiap toko. Rumusnya sejak 2015 tidak pernah berubah: **rata-rata penjualan 4 minggu terakhir × 1,2**. Hasilnya:

- Di toko dekat kampus, stok mi instan habis tiap Jumat-Sabtu. Pelanggan pindah ke kompetitor sebelah.
- Di toko perumahan, barang menumpuk setelah musim liburan, lalu kadaluarsa dan dibuang.
- Selisih stok (lost sales + waste) diperkirakan **4–6% omzet** tahunan.

Pesan dari Bu Sinta, COO:

> "Saya dengar orang lain pakai forecasting. Saya cuma mau tahu: kalau kita ganti rumus Pak Joko, berapa persen lebih akurat, dan apakah bisa dipercaya untuk semua toko, bukan cuma toko yang ramai?"

Pak Joko skeptis:

> "Penjualan itu ada polanya: hari Sabtu ramai, bulan tertentu ramai. Rumus saya sudah ngikutin itu kok. Kalau modelnya nggak jelas lebih bagus, saya nggak mau ganti."

## Kendala

- Ada 500 kombinasi toko × SKU. Tidak mungkin dibuat model manual satu per satu.
- Supplier butuh order **H-7**, dan tim ingin melihat proyeksi **28 hari** ke depan untuk negosiasi kontrak.
- Overstock dan stockout **tidak sama mahalnya**. Stockout pada barang pokok merusak loyalitas pelanggan.
- Pipeline harus jalan di server kecil kantor setiap minggu (tanpa GPU).

## Urgensi

Kontrak dengan dua supplier besar diperbarui **bulan depan**. Bu Sinta ingin angka proyeksi yang lebih baik sebelum negosiasi.
