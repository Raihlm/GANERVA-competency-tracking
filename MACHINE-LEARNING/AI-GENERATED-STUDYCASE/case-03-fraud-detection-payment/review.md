# Review & Debrief — Case 03

## Rubrik

| Aspek | Bobot | Yang dinilai |
|---|---|---|
| Desain evaluasi | 25% | Split waktu, threshold dipilih tanpa melihat test, ketidakpastian dilaporkan |
| Penanganan imbalance | 15% | Pilihan teknik beralasan, dampaknya diukur, bukan cuma dipakai |
| Kebijakan & biaya | 30% | Dua threshold optimal terhadap biaya + kapasitas, hitungan benar |
| Engineering | 15% | Fungsi skoring rapi, latency terukur dengan benar |
| Insight | 15% | Error analysis, sensitivitas, fitur yang diusulkan |

## Pertanyaan review
1. Apa yang terjadi pada skor probabilitas setelah oversampling? Apakah masih bisa dipakai untuk menghitung biaya?
2. Kenapa PR-AUC lebih informatif dari ROC-AUC di sini?
3. Bagaimana kamu menjamin kapasitas review terpenuhi kalau volume transaksi naik?
4. Fraudster beradaptasi. Seberapa sering model harus dilatih ulang, dan bagaimana kamu tahu?
5. Bagaimana cara menangani label yang terlambat (chargeback baru datang 30–90 hari kemudian)?

## Debrief (diisi setelah submit)
### Common pitfalls yang ditemukan
### Solusi pembanding
### Prinsip kunci
