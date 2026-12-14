# Story — "Chatbot yang Mengarang Konfigurasi"

**Perusahaan:** Kodeloka, perusahaan software dengan ±120 engineer. Semua service backend dibangun di atas framework web Python dengan dokumentasi yang panjang.
**Kamu:** Engineer di tim Developer Experience (DevEx).

## Situasi

Channel `#tanya-backend` di Slack berisi pertanyaan yang sama berulang-ulang: "gimana cara bikin dependency yang dipakai ulang?", "middleware CORS taruh di mana?", "kenapa background task-ku nggak jalan?". Engineer senior menghabiskan **±5 jam/minggu** menjawab hal yang sebenarnya ada di dokumentasi.

Dua bulan lalu, seorang engineer junior bertanya ke chatbot AI umum. Chatbot itu menjawab dengan percaya diri, menyebut **opsi konfigurasi yang tidak pernah ada**. Kode masuk ke produksi, error baru muncul saat traffic tinggi, insiden 45 menit.

Mbak Tari, Engineering Manager DevEx:

> "Aku mau asisten yang **hanya** menjawab dari dokumentasi kita, selalu kasih link ke bagian yang jadi sumbernya, dan berani bilang 'nggak ada di dokumentasi' kalau memang nggak ada. Mengarang itu lebih buruk daripada diam."

Engineer senior, Mas Fajar, skeptis:

> "Kalau aku nggak bisa ngukur seberapa sering dia bener, aku nggak akan rekomendasiin ke tim. Jangan demo pakai 3 pertanyaan yang udah dipilih-pilih ya."

## Kendala

- Dokumentasi diperbarui tiap rilis. Index harus bisa diperbarui tanpa membangun ulang semuanya.
- Engineer sering bertanya dalam **Bahasa Indonesia**, sementara dokumentasi berbahasa **Inggris**.
- Dokumentasi berisi banyak **potongan kode**, dan jawaban sering butuh kode.
- Budget: boleh pakai API LLM atau model lokal, tapi biaya per pertanyaan harus dilaporkan.
- Tim security mengingatkan: konten dokumen itu sendiri bisa berisi teks aneh. Asisten tidak boleh "menurut" instruksi yang tertulis di dalam dokumen.

## Urgensi

Ada **onboarding 15 engineer baru** bulan depan. Mbak Tari ingin asisten ini jadi bagian dari paket onboarding, kalau terbukti bisa dipercaya.
