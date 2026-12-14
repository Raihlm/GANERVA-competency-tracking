# Review & Debrief — Case 08

## Rubrik

| Aspek | Bobot | Yang dinilai |
|---|---|---|
| Keadilan eksperimen | 25% | Subset sama, tidak ada contoh test bocor ke few-shot/prompt, konfigurasi tercatat |
| Kualitas implementasi | 20% | Tiap pendekatan dikerjakan serius, output LLM tervalidasi |
| Abstain & kalibrasi | 15% | Confidence bermakna, trade-off coverage vs accuracy |
| Keamanan | 15% | Adversarial set relevan, mitigasi nyata, PII dipikirkan |
| Analisis biaya & latency | 10% | Proyeksi masuk akal dan asumsinya eksplisit |
| Decision memo | 15% | Jelas, berbasis angka, mempertimbangkan risiko & fallback |

## Pertanyaan review
1. Dari mana "confidence" LLM-mu berasal? Seberapa bisa dipercaya?
2. Kalau provider LLM mengganti versi model diam-diam, apa yang terjadi pada sistemmu?
3. Kenapa (atau kapan) model kecil yang di-train sendiri bisa mengalahkan LLM besar?
4. Prompt injection di klasifikasi: apa dampak terburuknya di kasus ini, dan apakah sama seriusnya dengan di agent yang bisa memanggil tool?
5. Bagaimana kamu memonitor kualitas routing setelah live tanpa label?

## Debrief (diisi setelah submit)
### Common pitfalls yang ditemukan
### Solusi pembanding
### Prinsip kunci
