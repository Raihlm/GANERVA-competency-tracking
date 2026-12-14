# Review & Debrief — Case 07

## Rubrik

| Aspek | Bobot | Yang dinilai |
|---|---|---|
| Kebenaran streaming | 25% | Benar-benar online, tidak ada look-ahead, state dikelola dengan benar |
| Evaluasi | 20% | Metrik window-based diimplementasikan benar, baseline adil |
| Kualitas deteksi | 20% | Recall & early detection vs false alarm |
| Generalisasi | 15% | Satu detector untuk banyak metrik tanpa tuning manual |
| Operasional | 20% | Alert dedup, desain skala 5.000 metrik, adaptasi "normal baru" |

## Pertanyaan review
1. Menormalisasi seluruh series sebelum deteksi: kenapa itu curang?
2. Bagaimana detectormu membedakan anomali dari pergeseran normal yang permanen?
3. Kalau satu insiden memicu 40 alert, apa yang dirasakan on-call? Bagaimana kamu mencegahnya?
4. Bagaimana kamu memilih threshold tanpa label di produksi?
5. Apa yang terjadi pada state detector saat service di-restart?

## Debrief (diisi setelah submit)
### Common pitfalls yang ditemukan
### Solusi pembanding
### Prinsip kunci
