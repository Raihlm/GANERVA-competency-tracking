# Story — "Pelanggan Kita Diam-Diam Pergi"

**Perusahaan:** NusaNet, ISP rumahan (internet + TV kabel + telepon) di kota-kota tier-2 Jawa Timur.
**Kamu:** Data scientist pertama di tim Customer Experience. Sebelumnya semua analisis dikerjakan di Excel oleh tim finance.

## Situasi

Tiga bulan terakhir, angka churn bulanan naik dari 1,6% ke 2,4%. Kedengarannya kecil, tapi dengan ARPU sekitar Rp300 ribu/bulan, CFO menghitung kebocoran pendapatan lebih dari Rp1 miliar per tahun kalau tren ini berlanjut. Penyebabnya diduga kuat: provider fiber nasional baru masuk ke tiga kota dengan promo agresif.

Tim retensi (6 orang) punya program "call & save": menelepon pelanggan, menawarkan voucher diskon Rp50 ribu atau upgrade kecepatan gratis 2 bulan. Masalahnya, mereka memilih siapa yang ditelepon secara acak, atau hanya pelanggan yang baru saja komplain. Kapasitas mereka cuma **±500 panggilan per bulan**, sementara basis pelanggan ribuan.

Pesan dari Bu Ratna, Head of Customer Experience, di Slack:

> "Aku nggak butuh model yang canggih-canggih. Aku butuh daftar 500 nama tiap tanggal 1 yang paling mungkin kabur, dan alasannya biar tim bisa ngomong yang relevan pas nelpon. Bisa?"

Lalu CFO ikut nimbrung:

> "Dan tolong buktikan ini lebih baik dari milih acak. Saya nggak mau bayar voucher ke orang yang memang nggak mau pergi."

## Kendala

- Data yang tersedia hanya snapshot profil pelanggan + layanan + tagihan dari sistem billing lama. Tidak ada log pemakaian harian.
- Data dari billing lama terkenal "kotor": ada kolom yang tipenya salah, ada nilai kosong yang tidak tertulis sebagai NULL.
- Tim retensi bukan orang teknis. Penjelasan "kenapa orang ini berisiko" harus bisa dibaca manusia.
- Laptop kantor kamu tidak punya GPU.

## Urgensi

Rapat direksi **3 minggu lagi**. Direksi akan memutuskan apakah budget voucher kuartal depan (Rp150 juta) dilanjutkan, dipotong, atau dialihkan ke iklan. Kamu diminta membawa bukti berbasis data.
