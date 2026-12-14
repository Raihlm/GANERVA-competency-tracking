# Review & Debrief — Case 05

## Rubrik

| Aspek | Bobot | Yang dinilai |
|---|---|---|
| Data handling | 15% | Split bersih, cek near-duplicate, augmentasi beralasan |
| Model & training | 20% | Transfer learning/arsitektur tepat, kurva training dianalisis |
| Threshold & metrik | 20% | Recall defect diprioritaskan sesuai cost asimetris |
| Robustness | 20% | Uji perturbasi sistematis, temuan dijelaskan |
| Explainability | 15% | Heatmap diinterpretasi kritis, bukan sekadar ditempel |
| Deployability | 10% | Latency/ukuran terukur di CPU, input aneh ditangani |

## Pertanyaan review
1. Recall 100% di test set: kamu senang atau curiga? Kenapa?
2. Augmentasi mana yang kamu pakai, dan apakah ada yang justru berbahaya untuk deteksi defect?
3. Kalau heatmap menyorot background, apa artinya?
4. Bagaimana sistem tahu kalau kamera bergeser atau lampu mati?
5. Defect jenis baru yang belum pernah dilihat: apakah model ini bisa menangkapnya?

## Debrief (diisi setelah submit)
### Common pitfalls yang ditemukan
### Solusi pembanding
### Prinsip kunci
