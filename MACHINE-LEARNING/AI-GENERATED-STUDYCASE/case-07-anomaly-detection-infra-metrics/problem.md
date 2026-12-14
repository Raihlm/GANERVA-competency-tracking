# Problem — Deteksi Anomali Streaming pada Metrik Infrastruktur

## Tujuan

### Fungsional
1. Detector **online/streaming**: untuk setiap titik `(timestamp, value)`, keluarkan `anomaly_score` dan `alert: bool` hanya dengan data masa lalu.
2. **Baseline threshold statis** sebagai pembanding (threshold ditentukan dari periode awal data).
3. Mekanisme **pengurangan noise alert** (mis. tidak bunyi berkali-kali untuk satu kejadian yang sama).

### Non-fungsional
- Detector yang sama (konfigurasi sama atau self-tuning) dipakai untuk **≥ 3 metrik berbeda**, tanpa tuning manual per metrik.
- Waktu proses per titik cukup cepat untuk ribuan metrik (ukur µs/ms per titik).

## Data
**Numenta Anomaly Benchmark (NAB)**, repo GitHub `numenta/NAB`:
- `data/realKnownCause/machine_temperature_system_failure.csv`
- `data/realKnownCause/ec2_request_latency_system_failure.csv`
- `data/realKnownCause/nyc_taxi.csv`
- Label: `labels/combined_windows.json` (jendela waktu anomali).

Label **hanya untuk evaluasi**. Detector tidak boleh melihatnya.

## Metrik evaluasi (definisikan dan implementasikan sendiri)
- **Window recall:** berapa jendela anomali yang terdeteksi (≥ 1 alert di dalam jendela).
- **Early detection:** seberapa awal di dalam jendela alert pertama muncul.
- **False alarms per minggu data:** alert di luar jendela mana pun.

## Constraints
- **Tidak ada look-ahead**: normalisasi, statistik, dsb. hanya dari data sebelum titik t.
- Ada **periode warm-up**. Jelaskan berapa lama dan apa yang terjadi selama itu.

## Edge cases
- Timestamp hilang / interval tidak rata.
- Nilai konstan lama lalu tiba-tiba berubah (level shift). Ini anomali atau "normal baru"?
- Pola musiman harian/mingguan (nyc_taxi).
- Drift pelan (machine_temperature).

## Acceptance criteria
- [ ] Window recall **≥ 70%** gabungan 3 dataset.
- [ ] False alarm per minggu **≤ 50%** dari baseline threshold statis pada recall yang sebanding.
- [ ] Plot setiap series dengan jendela label + titik alert (detector vs baseline).
- [ ] Bukti tidak ada look-ahead (penjelasan desain + test sederhana).
- [ ] Analisis trade-off sensitivitas: kurva false alarm vs recall ketika threshold detector digeser.
- [ ] Rancangan singkat: bagaimana detector ini dijalankan untuk 5.000 metrik (state per metrik, memori, restart).

## Deliverables
`src/` (detector dengan antarmuka `update(timestamp, value) -> (score, alert)`, baseline, evaluator), `report.md`, plot.

## Petunjuk stack
Python, numpy, pandas, matplotlib. Mulai dari metode statistik sederhana, baru naik ke yang lebih kompleks (statsmodels, scikit-learn, atau model sequence) hanya jika terbukti perlu.

## Di luar scope
Root-cause analysis lintas metrik, integrasi ke PagerDuty/Grafana.
