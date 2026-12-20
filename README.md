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

## Batasan

- Dokumen tanpa em dash
- Pisahkan observasi, inferensi, dan unknown
- Static analysis bukan runtime observation
- Kredensial hanya dari secrets
- Jangan publikasikan source proprietary atau exposure
