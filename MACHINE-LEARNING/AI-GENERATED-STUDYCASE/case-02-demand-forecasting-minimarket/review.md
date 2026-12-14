# Review & Debrief — Case 02

## Rubrik

| Aspek | Bobot | Yang dinilai |
|---|---|---|
| Pemahaman pola data | 15% | Tren, musiman mingguan/tahunan, perbedaan antar toko/SKU |
| Desain backtesting | 30% | Tidak ada look-ahead, multi-fold, horizon realistis |
| Baseline & perbandingan | 20% | Baseline diimplementasikan benar, perbandingan adil |
| Pemodelan | 15% | Peningkatan terukur, skalabel ke 500 series |
| Komunikasi bisnis | 20% | Bias, distribusi per series, rekomendasi rollout |

## Pertanyaan review
1. Kenapa random train/test split salah untuk time series?
2. Fitur lag apa yang aman dipakai untuk horizon 28 hari?
3. Satu model global vs 500 model lokal: apa trade-off-nya?
4. Kalau model under-forecast 5% secara konsisten, dampaknya ke toko apa?
5. Bagaimana kamu tahu modelmu masih valid 6 bulan lagi?

## Debrief (diisi setelah submit)
### Common pitfalls yang ditemukan
### Solusi pembanding
### Prinsip kunci
