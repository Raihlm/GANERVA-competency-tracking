# Problem — Forecast Penjualan Harian per Toko × SKU

## Tujuan

### Fungsional
1. Forecast **penjualan harian 28 hari ke depan** untuk setiap kombinasi (store, item).
2. Perbandingan yang adil terhadap **dua baseline**: (a) rumus Pak Joko (mean 4 minggu × 1,2, dibagi rata per hari), (b) *seasonal naive* (nilai di hari yang sama minggu lalu).
3. **Stretch goal:** prediction interval (misalnya P10–P90) supaya procurement bisa memilih tingkat safety stock.

### Non-fungsional
- Seluruh 500 series selesai di-train + forecast **< 10 menit** di laptop CPU.
- Evaluasi harus mensimulasikan kondisi nyata: model hanya tahu data **sampai hari forecast dibuat**.

## Data
Kaggle competition **Store Item Demand Forecasting Challenge** (`demand-forecasting-kernels-only`), file `train.csv` (2013–2017, kolom `date, store, item, sales`).
`test.csv` tidak punya label, jadi **abaikan**. Buat sendiri periode evaluasi dari akhir 2017.

## Kontrak output
`forecast.csv`: `date, store, item, forecast` (+ `p10, p90` jika stretch goal).

## Metrik
- **WAPE** (total absolute error / total aktual) sebagai metrik utama untuk bisnis.
- **sMAPE** sebagai metrik sekunder.
- Laporkan metrik **agregat** dan **distribusinya per series**. Bu Sinta ingin tahu apakah ada toko/SKU yang justru lebih buruk.
- **Bias** (over- vs under-forecast) dilaporkan terpisah.

## Constraints
- Tidak boleh memakai informasi dari masa depan relatif terhadap titik forecast (termasuk lewat fitur turunan).
- Evaluasi minimal **3 origin/fold** berbeda (backtesting), bukan satu potongan saja.

## Edge cases
- Hari dengan penjualan 0.
- Series yang volumenya sangat kecil vs sangat besar (pengaruh ke metrik persentase).
- Horizon jauh (hari ke-28) vs dekat (hari ke-1). Tunjukkan error per horizon.
- Tahun kabisat / akhir tahun.

## Acceptance criteria
- [ ] Skema backtesting dijelaskan dengan diagram/teks (tanggal train-end & horizon tiap fold).
- [ ] Model akhir mengalahkan rumus Pak Joko **≥ 15% WAPE relatif** rata-rata seluruh fold.
- [ ] Persentase series yang lebih buruk dari baseline dilaporkan beserta dugaan penyebabnya.
- [ ] Grafik error vs horizon (hari 1–28).
- [ ] Rekomendasi: apakah bisa diganti untuk **semua** toko, atau sebagian?
- [ ] Runtime end-to-end tercatat.

## Deliverables
`src/` pipeline, `notebooks/` EDA (pola mingguan/tahunan, tren), `report.md`, `forecast.csv` untuk fold terakhir.

## Petunjuk stack
pandas, numpy, scikit-learn. Boleh pakai statsmodels / LightGBM / statsforecast. Coba pahami juga kapan model statistik klasik cukup dan kapan butuh model global.

## Di luar scope
Optimasi jumlah order (inventory policy) secara penuh. Cukup diskusikan bagaimana forecast & interval dipakai.
