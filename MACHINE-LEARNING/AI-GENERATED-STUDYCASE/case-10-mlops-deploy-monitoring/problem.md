# Problem — Serving, Reproducibility & Monitoring Model Sentimen

> Pakai model terbaik dari case 04. Kalau case 04 belum selesai, pakai baseline sederhana. Fokus case ini adalah **sistem di sekitar model**, bukan akurasi.

## Tujuan

### 1. Training pipeline yang reproducible
- Satu perintah (`make train` atau sejenis) dari data mentah → model + metrik + metadata.
- Metadata minimal: versi kode (git commit), hash data, hyperparameter, versi library, metrik evaluasi, tanggal.
- Artefak disimpan dengan **versi** (registry sederhana berbasis folder/file pun boleh).

### 2. Serving API (kontrak)
```
POST /v1/sentiment
Request:  {"texts": ["...", "..."]}            // 1–64 teks
Response: {"model_version": "...",
           "results": [{"label": "positive|neutral|negative", "score": 0.0-1.0}]}

GET /health   → status + model_version yang sedang aktif
GET /metrics  → metrik operasional (format bebas, Prometheus lebih baik)
```
- Validasi input: batch > 64, teks bukan string, body kosong → error 4xx yang jelas.
- Dikemas sebagai **container image**.

### 3. Logging & monitoring
- Log setiap request (latency, ukuran batch, versi model, distribusi prediksi) **tanpa menyimpan teks mentah yang berisi PII**. Jelaskan strategimu.
- **Drift detection:** bandingkan distribusi input dan/atau prediksi di jendela waktu terbaru terhadap referensi.
- Laporan/alert sederhana ketika drift melewati ambang.

### 4. Rollout & rollback
- Cara mengganti versi model tanpa rebuild image (atau jelaskan kenapa kamu memilih rebuild).
- Prosedur rollback **< 5 menit**, terdokumentasi dan sudah dicoba.

## Simulasi drift
- Traffic "normal": data test dari case 04 (SmSA).
- Traffic "bergeser": kirim teks dari domain lain, mis. **NusaX-senti** (Hugging Face: `indonlp/NusaX-senti`, subset Bahasa Indonesia), atau data yang kamu modifikasi (slang baru, emoji berlebih).
- Tunjukkan detector-mu **menyala** pada traffic bergeser dan **diam** pada traffic normal.

## Non-fungsional
- Load test: **20 request/detik** (batch 16) selama 5 menit → p95 latency **< 300 ms**, error rate **< 0,1%**, di 1 container (2 vCPU).
- Startup container < 60 detik.

## Acceptance criteria
- [ ] `make train` (atau setara) di mesin bersih menghasilkan metrik yang sama (± toleransi yang kamu jelaskan).
- [ ] API sesuai kontrak + test otomatis (unit & integration) untuk validasi input dan response shape.
- [ ] Container image bisa di-build & di-run dengan instruksi di README case.
- [ ] Hasil load test (tools, skenario, angka) dilaporkan.
- [ ] Demo drift: grafik/statistik normal vs bergeser.
- [ ] Rollback dicoba dan waktunya dicatat.
- [ ] Rancangan retraining: kapan dipicu, data dari mana, bagaimana memvalidasi model baru sebelum menggantikan yang lama.
- [ ] CI sederhana (mis. GitHub Actions) yang menjalankan test + build image (**bonus**).

## Petunjuk stack
FastAPI (atau framework web lain), Docker, pytest, alat load test (k6/Locust/hey), MLflow atau DVC (opsional). Untuk drift, boleh implementasi uji statistik sendiri atau pakai library monitoring.

## Di luar scope
Kubernetes, autoscaling, feature store, A/B test infra.
