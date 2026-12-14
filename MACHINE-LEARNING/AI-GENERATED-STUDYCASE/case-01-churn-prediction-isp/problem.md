# Problem — Prediksi Churn & Prioritas Retensi

## Tujuan

### Fungsional
1. Model yang memberi **skor risiko churn** untuk setiap pelanggan.
2. Daftar **top-K pelanggan** untuk dihubungi tim retensi, lengkap dengan **alasan utama** (faktor yang mendorong skor) per pelanggan, dalam bahasa yang bisa dibaca non-teknis.
3. Analisis **berapa K yang optimal** secara bisnis (lihat skenario biaya di bawah). Jawabannya belum tentu 500.

### Non-fungsional
- **Reproducible:** satu perintah menghasilkan ulang model + metrik yang sama (seed dikunci).
- **Interpretable:** tim retensi dan direksi bisa memahami kenapa model memberi skor tinggi.
- **Ringan:** training < 5 menit di laptop CPU.

## Data

Dataset publik **Telco Customer Churn** (sampel IBM), tersedia di Kaggle: `blastchar/telco-customer-churn`.
Simpan di `data/` (sudah di-.gitignore). Anggap kolom `Churn` adalah label "pelanggan berhenti dalam periode observasi". Nilai mata uang anggap saja satuan tagihan NusaNet.

## Kontrak output

- `predictions.csv`: `customerID, churn_score (0–1), rank, top_reasons` (`top_reasons` = 1–3 faktor, teks singkat).
- Skor harus bisa **dimaknai sebagai probabilitas**. Kalau model bilang 0,7, kira-kira 70% pelanggan dengan skor segitu memang churn. Tunjukkan buktinya.

## Skenario biaya (untuk menentukan K)

- Biaya kontak per pelanggan: Rp15.000 (waktu agen).
- Voucher diberikan ke **semua** yang dihubungi: Rp50.000.
- Pelanggan churn yang dihubungi berhasil dipertahankan dengan peluang **30%**.
- Pelanggan yang berhasil dipertahankan bernilai **MonthlyCharges × 6 bulan** (anggap satuan ×1.000 rupiah).
- Pelanggan yang memang tidak mau churn tetap menerima voucher, jadi biayanya hangus.

Hitung expected profit sebagai fungsi K dan tentukan K terbaik. Bandingkan dengan pemilihan acak.

## Constraints
- Jangan memakai informasi yang **tidak akan tersedia** saat prediksi dibuat di awal bulan (waspadai *data leakage*).
- Evaluasi pada data yang **tidak pernah disentuh** saat memilih model/hyperparameter.

## Edge cases yang wajib kamu pikirkan
- Nilai kosong yang tersembunyi (string kosong, spasi) di kolom numerik.
- Pelanggan sangat baru (tenure 0 / 1 bulan).
- Kategori baru yang muncul di masa depan tapi tidak ada di data training.
- Distribusi kelas tidak seimbang (churn adalah minoritas).

## Acceptance criteria
- [ ] Ada **baseline sederhana** (minimal: aturan manual / model paling simpel) dan model akhir dibandingkan dengannya.
- [ ] Melaporkan ROC-AUC **dan** PR-AUC, serta **precision@K & lift@K** untuk K = 500 (atau proporsional dengan ukuran test set).
- [ ] Lift pada 10% teratas **≥ 2,5×** dibanding acak di test set.
- [ ] Kurva kalibrasi / reliability diagram dan interpretasinya.
- [ ] Kurva expected profit vs K, beserta rekomendasi K.
- [ ] Penjelasan global (faktor apa yang paling berpengaruh) **dan** per pelanggan.
- [ ] `report.md` terisi, termasuk bagian error analysis: pelanggan seperti apa yang sering salah diprediksi?

## Deliverables
- `src/` → kode pipeline (preprocessing → training → evaluasi → generate predictions).
- `notebooks/` → EDA (boleh berantakan, tapi kesimpulannya pindahkan ke report).
- `report.md`, `predictions.csv` (contoh dari test set).

## Petunjuk stack
Python, pandas, scikit-learn. Boleh coba library gradient boosting (XGBoost/LightGBM/CatBoost) atau library explainability, **tapi** pahami dulu baseline-nya.

## Di luar scope
Deployment/API (nanti di case 10), A/B test sungguhan.
