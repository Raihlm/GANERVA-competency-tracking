# Story — "Shift Malam Tidak Pernah Bohong"

**Perusahaan:** PT Logam Presisi, pengecoran logam di Cikarang yang memproduksi impeller untuk pompa air industri. Output ±4.000 unit/hari.
**Kamu:** Engineer di tim Digital Transformation pabrik (tim baru, 3 orang).

## Situasi

Setiap impeller dicek visual oleh inspektor QC: porositas, retak, sirip tidak terbentuk sempurna, permukaan kasar. Ada 4 inspektor per shift, masing-masing memeriksa ±1 unit tiap 6–7 detik.

Data QC 6 bulan terakhir menunjukkan pola yang jelas:
- **Defect lolos** ke pelanggan meningkat **2,8×** di shift malam (jam 02.00–05.00).
- Satu pelanggan besar (pabrik pompa ekspor) mengirim klaim: 37 unit cacat dalam satu batch, penalti + biaya retur ±Rp180 juta, dan ancaman audit supplier.
- Di sisi lain, inspektor yang "takut salah" me-reject unit yang sebenarnya OK. Rework/scrap tidak perlu itu menghabiskan material.

Pak Hendra, Plant Manager:

> "Saya sudah pasang kamera di ujung conveyor buat dokumentasi. Bisa nggak kamera itu yang bantu nentuin OK atau reject? Saya nggak minta ganti inspektor. Saya minta asisten yang nggak ngantuk."

Bu Lestari, QA Manager, lebih hati-hati:

> "Kalau mesin bilang OK padahal cacat, itu jauh lebih berbahaya daripada mesin bilang cacat padahal OK. Yang kedua masih bisa dicek ulang manusia. Dan saya harus bisa lihat *kenapa* mesin bilang cacat. Auditor pasti tanya."

## Kendala

- Komputer di line produksi: **mini PC industri tanpa GPU**.
- Pencahayaan pabrik berubah (siang/malam, lampu redup), dan posisi impeller di conveyor tidak selalu presisi.
- Jumlah contoh cacat terbatas dan jenisnya beragam.

## Urgensi

Audit supplier dari pelanggan ekspor dijadwalkan **5 minggu lagi**. Pak Hendra ingin menunjukkan bahwa ada tindakan korektif berbasis teknologi.
