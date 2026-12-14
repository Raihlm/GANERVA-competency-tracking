# Problem — Deteksi Fraud dengan Kebijakan Approve / Review / Block

## Tujuan

### Fungsional
1. Model yang memberi **skor fraud** per transaksi.
2. **Kebijakan keputusan** dengan dua threshold → `APPROVE`, `REVIEW`, `BLOCK`.
3. Perhitungan **total biaya** dari kebijakanmu vs baseline aturan sederhana.

### Non-fungsional
- Latency skoring **p95 < 50 ms per transaksi** (single request, CPU).
- Volume `REVIEW` tidak melebihi kapasitas **300/hari** (skalakan sesuai ukuran test set).

## Data
Kaggle **Credit Card Fraud Detection** (`mlg-ulb/creditcardfraud`): transaksi kartu Eropa selama 2 hari, fitur `Time`, `V1–V28` (PCA), `Amount`, label `Class`.

## Matriks biaya (satuan = satuan `Amount`)

| Kejadian | Biaya |
|---|---|
| Fraud di-APPROVE | `Amount` + 20 (chargeback fee) |
| Fraud di-REVIEW | 3 (biaya analis), fraud tertangkap |
| Fraud di-BLOCK | 0 |
| Transaksi sah di-REVIEW | 3 + 2 (friksi pelanggan) |
| Transaksi sah di-BLOCK | 10 + 10% `Amount` (kehilangan penjualan & reputasi merchant) |
| Transaksi sah di-APPROVE | 0 |

## Baseline yang harus dikalahkan
Aturan: `BLOCK` jika `Amount` > persentil 99 data training, sisanya `APPROVE`.

## Constraints
- Split berdasarkan **waktu** (`Time`), bukan acak. Model di produksi selalu memprediksi masa depan.
- Threshold dipilih di validation set, **bukan** di test set.
- **Dilarang** melaporkan accuracy sebagai metrik utama.

## Edge cases
- Transaksi `Amount = 0`.
- Baris duplikat.
- Ketidakseimbangan ekstrem: hanya ratusan contoh positif. Berapa yang jatuh di tiap split?
- Bagaimana kalau proporsi fraud di minggu depan 2× lipat?

## Acceptance criteria
- [ ] PR-AUC dan recall@precision tertentu dilaporkan, dengan **interval ketidakpastian** (mis. bootstrap). Positifnya sedikit, jadi angka tunggal menyesatkan.
- [ ] Total biaya kebijakanmu di test set **lebih rendah ≥ 40%** dari baseline aturan.
- [ ] Volume REVIEW per hari ≤ kapasitas.
- [ ] Latency p95 diukur dan dilaporkan (cara mengukurnya juga).
- [ ] Analisis sensitivitas: bagaimana total biaya berubah jika biaya chargeback 2× lipat?
- [ ] Error analysis pada fraud yang lolos: apakah ada pola nominal/waktu?

## Deliverables
`src/` (training, threshold selection, cost evaluation, fungsi `score(transaction) -> decision`), `report.md`.

## Petunjuk stack
scikit-learn, imbalanced-learn (opsional), LightGBM/XGBoost (opsional). Bandingkan minimal satu model linear dan satu non-linear.

## Di luar scope
Feature engineering berbasis histori kartu/perangkat (datanya tidak tersedia). Tapi **tuliskan** di report fitur apa yang akan kamu minta ke tim data jika tersedia.
