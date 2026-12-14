# Story — "Ribuan Ulasan, Nol yang Membaca"

**Perusahaan:** Belanjaku, aplikasi review & pemesanan tempat makan/tempat wisata di Indonesia, ±2 juta pengguna aktif bulanan.
**Kamu:** ML engineer di tim Customer Experience (CX).

## Situasi

Setiap hari masuk **8.000–12.000 ulasan** berbahasa Indonesia. Gayanya campur aduk: bahasa baku, slang ("mantul", "zonk", "b aja"), singkatan ("gk", "bgt"), emoji, kadang campur Inggris. Tim CX (5 orang) hanya sanggup membaca sampel acak ±300 ulasan per hari.

Bulan lalu ada kejadian memalukan: satu mitra restoran besar menerima puluhan ulasan negatif soal keracunan makanan dalam 2 hari. Tidak ada yang sadar sampai beritanya viral di media sosial. Direktur Operasional bertanya di rapat:

> "Kita punya semua datanya. Kenapa kita tahu belakangan dari Twitter?"

Mas Rizky, Lead CX, menjelaskan kebutuhannya:

> "Aku mau tiap ulasan otomatis dikasih label positif/netral/negatif. Yang negatif masuk antrean CS. Terus dashboard harian per mitra, biar kalau negatifnya tiba-tiba naik, kita langsung tahu. Oh iya, server kita cuma CPU ya, nggak ada GPU di produksi."

Tech lead kamu menambahkan:

> "Sebelum lompat ke transformer, tunjukkan dulu baseline klasik. Kalau beda akurasinya cuma 2% tapi 50× lebih lambat dan lebih mahal, itu keputusan bisnis yang harus kita diskusikan."

## Kendala

- Produksi: **CPU only**, 2 vCPU per instance.
- Training boleh pakai GPU gratisan (Colab/Kaggle) untuk eksperimen.
- Bahasa informal & sarkasme ("pelayanannya cepet banget, cuma 2 jam 👍").
- Label dari anotator manusia juga tidak sempurna.

## Urgensi

Ada kampanye besar **"Pesta Kuliner Nusantara" 1 bulan lagi**. Volume ulasan diperkirakan 3×. CX harus sudah punya sistem triage sebelum itu.
