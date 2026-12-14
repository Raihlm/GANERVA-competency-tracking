# Review & Debrief — Case 06

## Rubrik

| Aspek | Bobot | Yang dinilai |
|---|---|---|
| Desain evaluasi | 30% | Split temporal benar, definisi relevansi jelas, tidak ada leakage |
| Model | 20% | Pendekatan dipahami (bukan black-box), tuning di validation |
| Beyond-accuracy | 15% | Coverage, popularity bias, analisis per segmen |
| Cold-start | 15% | Strategi masuk akal untuk user & item baru |
| Engineering | 10% | `recommend` cepat, edge cases ditangani |
| Komunikasi | 10% | Rencana A/B test & metrik online yang tepat |

## Pertanyaan review
1. Kenapa memprediksi rating dengan akurat (RMSE) belum tentu menghasilkan ranking yang bagus?
2. Bagaimana kalau baseline popularitas ternyata sulit dikalahkan? Apa artinya?
3. Offline metric naik tapi online metric turun: penyebabnya apa saja?
4. Feedback loop: apa yang terjadi kalau model dilatih ulang dari klik yang ia sendiri hasilkan?
5. Precompute semua rekomendasi tiap malam: kapan ini cukup dan kapan tidak?

## Debrief (diisi setelah submit)
### Common pitfalls yang ditemukan
### Solusi pembanding
### Prinsip kunci
