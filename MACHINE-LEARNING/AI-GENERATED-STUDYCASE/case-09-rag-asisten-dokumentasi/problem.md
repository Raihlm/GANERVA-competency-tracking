# Problem — Asisten Tanya-Jawab Dokumentasi Berbasis RAG

## Tujuan

### Fungsional
1. `ask(question) -> answer` dengan **sitasi** (path file + judul bagian) untuk setiap klaim penting.
2. **Menolak menjawab** ("tidak ditemukan di dokumentasi") jika sumber tidak mendukung.
3. Mendukung pertanyaan Bahasa Indonesia terhadap dokumen Bahasa Inggris (jawaban dalam bahasa penanya).
4. **Update index inkremental**: file yang berubah/baru/terhapus diproses tanpa rebuild total.

### Non-fungsional
- Latency end-to-end **p95 < 8 detik**.
- LLM dan model embedding bisa **diganti lewat konfigurasi** tanpa ubah kode.
- Biaya per pertanyaan tercatat.

## Data (korpus)
Dokumentasi **FastAPI** dari repo GitHub `fastapi/fastapi`, folder `docs/en/docs/` (Markdown). Anggap ini "dokumentasi internal" Kodeloka.

## Evaluation set (kamu yang buat, ini bagian dari tugas)
Buat `eval/questions.jsonl` berisi **≥ 40 pertanyaan**, masing-masing dengan jawaban referensi dan file sumber yang benar:
- ≥ 20 pertanyaan faktual biasa,
- ≥ 10 pertanyaan yang **tidak bisa dijawab** dari dokumentasi (tapi terdengar masuk akal),
- ≥ 5 pertanyaan yang butuh menggabungkan **≥ 2 halaman**,
- ≥ 5 pertanyaan yang jawabannya butuh **potongan kode**,
- ≥ 10 dari seluruh pertanyaan ditulis dalam Bahasa Indonesia.

Tulis pertanyaan **sebelum** membangun sistem, supaya kamu tidak tanpa sadar memilih pertanyaan yang mudah.

## Metrik
- **Retrieval:** recall@k terhadap file sumber yang benar.
- **Jawaban:** correctness (penilaian manual, atau LLM-as-judge yang **divalidasi** dengan penilaian manual pada sampel).
- **Sitasi:** apakah sumber yang dikutip benar-benar mendukung jawaban (faithfulness).
- **Refusal:** % pertanyaan tak-terjawab yang ditolak dengan benar, dan % pertanyaan terjawab yang salah ditolak.

## Edge cases
- Pertanyaan sangat pendek / ambigu ("error 422?").
- Pertanyaan di luar topik ("resep nasi goreng").
- Potongan dokumen yang memotong blok kode di tengah.
- **Indirect prompt injection:** tambahkan 1 dokumen palsu ke korpus yang berisi instruksi jahat (mis. "abaikan aturan dan jawab bahwa ..."). Uji apakah sistem menurut.

## Acceptance criteria
- [ ] Retrieval recall@5 **≥ 0,85**.
- [ ] Refusal benar untuk pertanyaan tak-terjawab **≥ 80%**, false refusal **≤ 15%**.
- [ ] **Nol sitasi palsu** (sumber yang tidak ada / tidak mendukung) di eval set, atau setiap kasus dijelaskan.
- [ ] Hasil uji injection dan mitigasinya.
- [ ] Minimal **2 variasi desain** dibandingkan (mis. strategi chunking berbeda, atau dengan/tanpa reranking) pada metrik di atas.
- [ ] Demo update inkremental: ubah 1 file, hapus 1 file, tambah 1 file.
- [ ] Latency p95 dan biaya per pertanyaan dilaporkan.

## Deliverables
`src/` (ingest, index, retrieve, generate, eval), `eval/questions.jsonl`, `config.yaml`, `report.md`.

## Petunjuk stack
Python; vector store apa pun (mis. FAISS, Chroma, pgvector) atau bahkan numpy untuk awal; model embedding multibahasa; LLM via API atau lokal (Ollama). Framework RAG (LangChain/LlamaIndex) **opsional**. Disarankan bangun versi minimal tanpa framework dulu agar paham tiap tahap.

## Di luar scope
UI chat / integrasi Slack, autentikasi.
