# Problem — Intent Routing: LLM Prompting vs Model yang Di-train Sendiri

## Tujuan

### Fungsional
Bangun dan bandingkan **minimal 3 pendekatan** untuk mengklasifikasikan pesan ke 1 dari 77 intent:
1. **Baseline klasik** (representasi teks sederhana + model linear).
2. **Model yang kamu train sendiri** di atas representasi yang lebih kuat (mis. fine-tune encoder kecil, atau embedding + classifier).
3. **LLM prompting** (zero-shot dan/atau few-shot) via API atau model lokal (mis. lewat Ollama).

Semua pendekatan harus mendukung **abstain**: kembalikan `general_queue` ketika tidak yakin.

### Non-fungsional
- Output LLM **wajib valid**: selalu salah satu dari 77 label atau `general_queue`. Tidak boleh teks bebas.
- Ukur latency p50/p95 dan biaya per 1.000 request untuk tiap pendekatan.

## Data
**Banking77** (Hugging Face: `PolyAI/banking77`): ±13 ribu pertanyaan nasabah bank dalam bahasa Inggris, 77 intent, split train/test.

Untuk membatasi biaya LLM, boleh evaluasi LLM pada **subset test terstratifikasi ≥ 500 contoh**. Semua pendekatan **wajib** dievaluasi pada subset yang sama agar adil.

## Kontrak
```
route(message: str) -> {"intent": str, "confidence": float, "approach": str, "latency_ms": float}
```

## Skenario wajib
1. **Data penuh:** semua data train.
2. **Data langka:** hanya **10 contoh per intent**. Bagaimana peringkat pendekatan berubah?
3. **Adversarial set:** buat sendiri ≥ 20 pesan uji: prompt injection, pesan berisi PII palsu, pesan campur bahasa Indonesia, pesan di luar domain bank, pesan sangat panjang.

## Constraints
- API key disimpan di `.env` (sudah di-.gitignore), **jangan** di-commit.
- Prompt dan konfigurasi LLM (model, temperature, dll.) dicatat dan versi-nya disimpan.
- Hasil LLM harus reproducible semampunya; jelaskan sumber non-determinisme.

## Acceptance criteria
- [ ] Tabel perbandingan: accuracy, macro-F1, coverage vs accuracy saat abstain, latency p50/p95, biaya/bulan (proyeksi 15k pesan/hari), kebutuhan data.
- [ ] Hasil skenario data penuh **dan** data langka.
- [ ] Hasil adversarial set per pendekatan + mitigasi yang kamu terapkan.
- [ ] Analisis 5 pasangan intent yang paling sering tertukar.
- [ ] **Decision memo** (1 halaman, di `report.md`) untuk CTO: rekomendasi, alasan, risiko, rencana fallback. Termasuk opsi hybrid jika relevan.

## Deliverables
`src/` (tiap pendekatan, evaluator, cost calculator), `prompts/`, `adversarial_set.jsonl`, `report.md`.

## Petunjuk stack
scikit-learn, Hugging Face `transformers`/`sentence-transformers`, SDK provider LLM pilihanmu atau Ollama untuk model lokal. Pelajari fitur structured output / constrained decoding dari provider yang kamu pakai.

## Di luar scope
Multi-turn conversation, ekstraksi entitas (nomor rekening, nominal).
