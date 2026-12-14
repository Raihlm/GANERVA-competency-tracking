# Review & Debrief — Case 10

## Rubrik

| Aspek | Bobot | Yang dinilai |
|---|---|---|
| Reproducibility | 20% | Satu perintah, metadata lengkap, versi artefak jelas |
| API & testing | 20% | Kontrak dipatuhi, validasi input, test otomatis |
| Performa | 15% | Load test benar metodenya, bottleneck dipahami |
| Monitoring & drift | 25% | Sinyal yang tepat, simulasi meyakinkan, PII ditangani |
| Rollout/rollback | 10% | Prosedur nyata dan sudah diuji |
| Retraining design | 10% | Trigger, validasi, dan guardrail masuk akal |

## Pertanyaan review
1. Model dimuat sekali saat startup atau per request? Apa dampaknya ke latency & memori?
2. Drift input terdeteksi tapi akurasi tidak turun: apa yang kamu lakukan?
3. Akurasi turun tapi drift input tidak terdeteksi: mungkinkah? Kenapa?
4. Bagaimana kamu tahu metrik load test-mu mencerminkan produksi?
5. Siapa yang boleh mempromosikan model baru ke produksi, dan apa yang harus dicek dulu?

## Debrief (diisi setelah submit)
### Common pitfalls yang ditemukan
### Solusi pembanding
### Prinsip kunci
