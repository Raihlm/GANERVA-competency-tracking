# Review & Debrief — Case 04

## Rubrik

| Aspek | Bobot | Yang dinilai |
|---|---|---|
| Baseline klasik | 15% | Dibuat dengan serius, bukan asal, preprocessing beralasan |
| Fine-tuning | 20% | Setup training benar, tidak overfit, memanfaatkan validation |
| Evaluasi | 20% | Macro-F1, confusion matrix, perbandingan adil |
| Error analysis | 20% | Kategorisasi kesalahan yang jujur dan informatif |
| Engineering | 15% | `predict` robust, test edge cases, latency diukur benar |
| Keputusan | 10% | Rekomendasi konsisten dengan angka trade-off |

## Pertanyaan review
1. Kenapa macro-F1 dan bukan accuracy/micro-F1?
2. Apa yang dilakukan tokenizer ke slang dan emoji? Kamu sudah cek?
3. Berapa banyak error yang sebenarnya label noise? Apa implikasinya?
4. Kalau latency transformer terlalu tinggi, apa saja opsi yang ada sebelum menyerah ke baseline?
5. Kelas netral sering paling sulit. Kenapa menurutmu?

## Debrief (diisi setelah submit)
### Common pitfalls yang ditemukan
### Solusi pembanding
### Prinsip kunci
