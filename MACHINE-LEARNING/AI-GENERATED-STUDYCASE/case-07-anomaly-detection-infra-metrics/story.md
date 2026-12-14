# Story — "300 Alert Seminggu, yang Penting Malah Terlewat"

**Perusahaan:** AwanLokal, penyedia cloud hosting & VPS lokal untuk UMKM dan startup.
**Kamu:** Engineer di tim SRE (Site Reliability Engineering), 5 orang dengan rotasi on-call.

## Situasi

Monitoring AwanLokal memakai **threshold statis**: CPU > 85% → alert, latency > 500 ms → alert, suhu mesin > X → alert. Hasilnya:

- **±300 alert per minggu**. Hasil audit on-call: ±90% tidak butuh tindakan (spike sesaat, batch job terjadwal, traffic normal malam minggu).
- On-call engineer mulai **mengabaikan** notifikasi (alert fatigue). Dua orang mengajukan resign dengan alasan burnout.
- Ironisnya, bulan lalu ada **insiden besar**: suhu satu rak server naik pelan-pelan selama berjam-jam sebelum mesin mati, dan tidak pernah melewati threshold sampai terlambat. 40 VPS pelanggan down 3 jam, kompensasi SLA dibayar.

Mas Bayu, SRE Lead, di post-mortem:

> "Threshold statis itu buta konteks. Jam 2 pagi CPU 70% itu aneh, jam 8 malam normal. Dan perubahan pelan itu nggak pernah ketangkep. Aku mau detector yang belajar pola normal tiap metrik, kasih tahu lebih awal, dan *jauh* lebih jarang bikin HP bunyi."

## Kendala

- Hampir tidak ada label "ini anomali". Yang ada hanya catatan insiden dari post-mortem.
- Detector harus jalan **streaming**: saat titik data baru datang, keputusan harus diambil dengan hanya melihat masa lalu.
- Ada ribuan metrik. Tidak mungkin menyetel parameter satu per satu secara manual.
- Pola normal berubah (deploy baru, pelanggan baru) dan detector harus beradaptasi.

## Urgensi

Dua engineer on-call akan keluar akhir bulan. Mas Bayu harus menunjukkan ke manajemen bahwa beban on-call bisa diturunkan **sebelum rekrutmen pengganti selesai**.
