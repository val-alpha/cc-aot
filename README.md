# cc-aot

Research repo for Bun AOT (Ahead-of-Time) compilation analysis.

## Tujuan

Menganalisis mekanisme AOT compilation pada Bun, membandingkan dengan mode `--no-aot`,
mengevaluasi tool reverse engineering (cc2js, bun-aot-decompiler, unbun, REA, Ghidra)
pada artifact hasil compile, dan menyusun rekomendasi.

## Struktur

- `docs/research-plan.md` - Rencana riset dan fase-fase pengerjaan
- `docs/evidence-register.md` - Register bukti (Evidence ID) dari setiap observasi
- `docs/verification-log.md` - Log verifikasi command, output, dan hasil
- `docs/final-report.md` - Laporan akhir riset
- `lab/fixtures/` - Synthetic fixtures dan compiled binaries untuk eksperimen

## Temuan Utama

- AOT (Bun 1.5+) memberikan performa 41-62x lebih cepat dan binary 56% lebih kecil
- Binary AOT tidak mengandung source code JavaScript, mencegah recovery via cc2js
- Binary JIT mengandung source code plaintext yang bisa diekstrak
- Flag `--trim` mengurangi ukuran binary hingga 72%

## Batasan

- Dokumen tanpa em dash
- Pisahkan observasi, inferensi, dan unknown
- Static analysis bukan runtime observation
- Kredensial hanya dari secrets
- Jangan publikasikan source proprietary atau exposure
