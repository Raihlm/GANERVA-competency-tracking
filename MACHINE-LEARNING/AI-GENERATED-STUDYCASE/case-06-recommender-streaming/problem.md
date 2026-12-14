# Problem — Rekomendasi Personal "Untuk Kamu" (Top-10)

## Tujuan

### Fungsional
1. `recommend(user_id, k=10)` → 10 film yang belum pernah di-rating user tersebut.
2. **Baseline popularitas** sebagai pembanding.
3. Strategi **cold-start**:
   - User baru dengan 0 interaksi + 3 genre pilihan onboarding.
   - Film baru yang belum punya rating.

### Non-fungsional
- Latency `recommend` **p95 < 50 ms** (precompute boleh, jelaskan trade-off-nya).
- Offline evaluation yang meniru kondisi produksi.

## Data
**MovieLens 1M** dari GroupLens (grouplens.org): ~1 juta rating dari ~6.000 user untuk ~3.900 film, plus metadata genre & demografi dasar.

## Metrik
- Akurasi ranking: **Recall@10, NDCG@10**.
- Di luar akurasi: **catalog coverage** (berapa % katalog muncul di rekomendasi semua user) dan **popularity bias** (rata-rata popularitas item yang direkomendasikan).

## Constraints
- Split evaluasi **berbasis waktu** (interaksi terakhir user = masa depan), bukan acak per rating.
- Item di set evaluasi tidak boleh "bocor" ke training.
- Tentukan dan jelaskan: rating berapa yang dianggap "relevan"?

## Edge cases
- User dengan sangat sedikit interaksi di training.
- Film dengan sangat sedikit rating.
- User yang semua rating-nya rendah.
- `user_id` yang tidak dikenal.
- Semua kandidat film sudah ditonton (k lebih besar dari sisa katalog).

## Acceptance criteria
- [ ] NDCG@10 model **≥ 20% lebih tinggi (relatif)** dari baseline popularitas.
- [ ] Catalog coverage **≥ 3×** baseline popularitas.
- [ ] Hasil per segmen user (sedikit vs banyak interaksi) dilaporkan.
- [ ] Demo cold-start: contoh output untuk user baru dengan 3 genre, dan bagaimana film baru bisa muncul.
- [ ] Latency p95 terukur.
- [ ] Diskusi: trade-off akurasi vs coverage/diversity, dan apa yang akan kamu ukur di A/B test online.

## Deliverables
`src/` (split, baselines, model, evaluate, recommend), `report.md`.

## Petunjuk stack
pandas, numpy, scipy (sparse), scikit-learn. Library rekomendasi (mis. `implicit`, `surprise`, LightFM) boleh, tapi coba implementasikan minimal satu pendekatan sendiri agar paham.

## Di luar scope
Serving infra penuh, real-time update dari event streaming.
