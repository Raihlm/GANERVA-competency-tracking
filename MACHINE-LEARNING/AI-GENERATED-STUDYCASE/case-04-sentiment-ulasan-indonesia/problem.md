# Problem — Klasifikasi Sentimen Ulasan Berbahasa Indonesia

## Tujuan

### Fungsional
1. Klasifikasi ulasan ke `positive`, `neutral`, `negative` + confidence score.
2. **Dua tahap wajib:**
   - **Tahap A, baseline klasik:** representasi teks sederhana + model linear.
   - **Tahap B, model pretrained:** fine-tune model bahasa (yang mendukung Bahasa Indonesia).
3. **Laporan perbandingan** A vs B untuk keputusan bisnis.

### Non-fungsional
- Inferensi CPU: ukur **latency p50/p95 per ulasan** dan **throughput (ulasan/detik)** dengan batch.
- Ukuran artefak model dicatat.

## Data
**SmSA** dari benchmark IndoNLU (Hugging Face: `indonlp/indonlu`, config `smsa`): ulasan berbahasa Indonesia dengan 3 label sentimen, sudah dibagi train/validation/test.
Jika label test tidak tersedia di versi yang kamu unduh, pakai validation sebagai test dan sisihkan sebagian train sebagai validation. **Tulis keputusan ini** di report.

## Kontrak fungsi
```
predict(texts: list[str]) -> list[{"label": str, "score": float}]
```
Harus menangani input aneh tanpa crash (lihat edge cases).

## Constraints
- Pemilihan hyperparameter hanya di validation set.
- Seed dan versi library dicatat.
- Untuk tahap B, catat GPU/waktu training yang dipakai.

## Edge cases
- String kosong / hanya spasi / hanya emoji / hanya tanda baca.
- Teks sangat panjang (> batas token model).
- Teks berbahasa Inggris atau campur bahasa.
- Negasi ("tidak buruk", "gak enak sama sekali").
- Sarkasme.

## Acceptance criteria
- [ ] Macro-F1 + confusion matrix untuk A dan B di test set.
- [ ] Model B mengungguli A, **atau** kamu menjelaskan kenapa tidak dengan bukti.
- [ ] Tabel trade-off: macro-F1, latency p95 CPU, throughput, ukuran model, waktu training.
- [ ] **Error analysis:** ambil ≥ 50 contoh salah prediksi dari model terbaik, kategorikan penyebabnya (sarkasme, negasi, slang, label noise, ambigu, dll.), hitung proporsinya.
- [ ] Test sederhana (pytest) untuk `predict` yang mencakup edge cases di atas.
- [ ] Rekomendasi akhir: model mana yang dipakai untuk kampanye 1 bulan lagi, dan kenapa.

## Deliverables
`src/` (preprocessing, train_baseline, train_transformer, predict, evaluate), `tests/`, `report.md`.

## Petunjuk stack
scikit-learn untuk tahap A. Hugging Face `transformers` + `datasets` + PyTorch untuk tahap B. Cari model pretrained Indonesia di Hugging Face Hub (contoh keluarga: IndoBERT) atau model multibahasa.

## Di luar scope
Dashboard & API produksi (case 10 akan memakai model dari case ini).
