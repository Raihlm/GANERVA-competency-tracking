# Machine Learning & AI Path

10 case berbasis masalah nyata, mulai dari ML tabular klasik sampai LLM, RAG, dan MLOps.
Kerjakan **sendiri dulu**, lalu minta review (lihat CLAUDE.md di root).

## Roadmap

| # | Case | Bidang | Konsep utama | Level |
|---|---|---|---|---|
| 01 | [Churn prediction ISP](case-01-churn-prediction-isp/) | ML tabular | Baseline, leakage, kalibrasi, keputusan berbasis biaya | ⭐ |
| 02 | [Demand forecasting minimarket](case-02-demand-forecasting-minimarket/) | Time series | Backtesting, horizon, baseline musiman | ⭐⭐ |
| 03 | [Fraud detection payment](case-03-fraud-detection-payment/) | ML tabular | Imbalance ekstrem, threshold policy, cost matrix | ⭐⭐ |
| 04 | [Sentimen ulasan Indonesia](case-04-sentiment-ulasan-indonesia/) | NLP / DL | Baseline klasik vs fine-tune transformer, error analysis | ⭐⭐⭐ |
| 05 | [Inspeksi visual casting](case-05-visual-inspection-casting/) | Computer vision / DL | Transfer learning, robustness, explainability | ⭐⭐⭐ |
| 06 | [Recommender streaming](case-06-recommender-streaming/) | Recommender system | Ranking metrics, cold-start, popularity bias | ⭐⭐⭐ |
| 07 | [Anomaly detection metrik infra](case-07-anomaly-detection-infra-metrics/) | Unsupervised / streaming | Online detection, no look-ahead, alert fatigue | ⭐⭐⭐ |
| 08 | [LLM vs fine-tune ticket triage](case-08-llm-vs-finetune-ticket-triage/) | LLM / NLP | Perbandingan biaya-latency-akurasi, structured output, prompt injection | ⭐⭐⭐⭐ |
| 09 | [RAG asisten dokumentasi](case-09-rag-asisten-dokumentasi/) | LLM / RAG | Retrieval eval, grounding, sitasi, indirect injection | ⭐⭐⭐⭐ |
| 10 | [MLOps deploy & monitoring](case-10-mlops-deploy-monitoring/) | MLOps | Reproducibility, serving, drift, rollback | ⭐⭐⭐⭐ |

Urutan disarankan 01 → 10. Case 10 memakai model dari case 04.

## Isi tiap case

```
case-XX-.../
├── story.md      # konteks bisnis & kenapa ini mendesak
├── problem.md    # spesifikasi, data, constraints, edge cases, acceptance criteria
├── review.md     # rubrik + pertanyaan self-check; bagian debrief diisi saat review
├── report.md     # template laporanmu (isi sendiri)
├── data/         # dataset (tidak di-commit)
├── notebooks/    # eksplorasi
└── src/          # kode pipeline
```

## Alur kerja per case
1. Baca `story.md`, lalu `problem.md`.
2. Unduh data ke `data/` (sumber disebut di `problem.md`).
3. Kerjakan: EDA di `notebooks/`, kode final di `src/`.
4. Isi `report.md` dan centang acceptance criteria.
5. Minta review: *"review case-XX, ini hasil kerjaku"*.

## Setup environment (saran)
Satu virtual env per case supaya dependensi tidak bentrok:
```bash
cd case-XX-...
python -m venv .venv && source .venv/bin/activate
pip install <library yang kamu butuhkan>
pip freeze > requirements.txt   # catat versinya
```
Butuh GPU untuk case 04/05/08? Pakai Google Colab atau Kaggle Notebooks, lalu ukur inferensi tetap di CPU lokal.
