# Problem — Inspeksi Visual Otomatis Produk Casting

## Tujuan

### Fungsional
1. Klasifikasi gambar impeller: `ok` vs `defective`, dengan skor.
2. **Visualisasi penjelasan**: tunjukkan area gambar yang paling memengaruhi keputusan model.
3. Kebijakan threshold sesuai prioritas QA (missed defect jauh lebih mahal dari false reject).

### Non-fungsional
- Inferensi CPU **< 100 ms per gambar** (p95), ukuran model **< 50 MB**.
- Robust terhadap variasi pencahayaan, blur ringan, dan rotasi.

## Data
Kaggle **casting product image data for quality inspection** (`ravirajsinh45/real-life-industrial-dataset-of-casting-product`): gambar top-view impeller, kelas `def_front` dan `ok_front`, sudah ada folder train/test.

## Kontrak fungsi
```
inspect(image_path) -> {"label": "ok"|"defective", "score": float, "heatmap_path": str}
```

## Constraints
- Threshold ditentukan di validation set (yang kamu buat sendiri dari train).
- Training boleh di GPU (Colab/Kaggle), inferensi **diukur di CPU**.

## Edge cases
- Gambar yang hampir identik muncul di train dan test (cek apakah ada, dan apa dampaknya ke kepercayaan pada angka test).
- Gambar lebih gelap/terang dari distribusi training.
- Gambar sedikit blur (getaran conveyor) atau berotasi.
- Input bukan impeller sama sekali / kamera tertutup (gambar hitam). Apa yang harus sistem lakukan?

## Acceptance criteria
- [ ] **Recall kelas defective ≥ 98%** di test set, dengan false reject rate dilaporkan (target ≤ 10%).
- [ ] Confusion matrix + threshold yang dipilih + alasannya.
- [ ] **Robustness test:** buat versi perturbed dari test set (brightness ±30%, Gaussian blur, rotasi ±15°). Laporkan penurunan recall/FRR per perturbasi.
- [ ] Heatmap untuk ≥ 10 contoh (benar & salah), dengan interpretasi singkat apakah model "melihat" area yang benar.
- [ ] Latency CPU & ukuran model terukur.
- [ ] Strategi untuk input aneh (gambar hitam/bukan produk) diimplementasikan atau dirancang.

## Deliverables
`src/` (dataset, train, evaluate, robustness, inspect), `report.md`, folder contoh heatmap.

## Petunjuk stack
PyTorch + torchvision (atau Keras). Pertimbangkan transfer learning dari model pretrained ringan. Ekspor ke ONNX itu opsional tapi bagus untuk latency.

## Di luar scope
Integrasi PLC/reject arm, lokalisasi defect per pixel (segmentation).
