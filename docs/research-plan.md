# Research Plan: Bun AOT Compilation Analysis

## Latar Belakang

Bun menawarkan fitur AOT compilation untuk meningkatkan performa startup.
Riset ini bertujuan memahami mekanisme internal AOT, membandingkan output
dengan mode `--no-aot`, dan mengevaluasi kemampuan tool reverse engineering
untuk menganalisis artifact hasil compile.

## Fase Riset

### Fase 1: Review Sumber Primer

- Dokumentasi resmi Bun tentang AOT compilation
- Source code WebKit (JavaScriptCore) terkait AOT
- Dokumentasi dan source Claude Code terkait implementasi

### Fase 2: Synthetic AOT Lab

- Buat fixture JavaScript sederhana
- Compile dengan `bun build --compile` (AOT)
- Compile dengan `bun build --compile --no-aot`
- Bandingkan ukuran artifact, struktur, dan performa

### Fase 3: Inventory Artifact Target

- Identifikasi artifact yang dihasilkan
- Analisis read-only struktur binary
- Catat Evidence ID untuk setiap temuan

### Fase 4: Evaluasi Tool Reverse Engineering

Tool yang dievaluasi:

| Tool | Deskripsi |
|------|-----------|
| cc2js | Decompiler JavaScript dari binary |
| bun-aot-decompiler | Decompiler khusus Bun AOT |
| unbun | Unpacker Bun bundle |
| REA (Reverse Engineer Anything) | Framework reverse engineering |
| Ghidra | Platform analysis native binary |

Evaluasi dilakukan pada fixture kecil hasil Fase 2.

### Fase 5: Deep Analysis (Opsional)

Hanya dilakukan jika Fase 1 hingga 4 berhasil.

### Fase 6: Final Report

Laporan akhir berisi:

- Observasi (fakta dari bukti)
- Inferensi (kesimpulan dari observasi)
- Unknown (hal yang belum diketahui)
- Kegagalan (apa yang tidak berhasil)
- Rekomendasi

## Batasan dan Aturan

- Dokumen tanpa em dash
- Pisahkan observasi, inferensi, dan unknown
- Static analysis bukan runtime observation
- Kredensial hanya dari secrets
- Jangan publikasikan source proprietary atau exposure
- REA, Ghidra, dan Exa: muat skill reverse-engineer-anything sebelum analisis binary
- Bun compile: open_binary lalu inspect_artifact
- Native/AOT: gunakan workflow native atau Ghidra yang tersedia
- Exa: gunakan connector_exa_a64c.web_search_exa dan web_fetch_exa untuk sumber primer
- Jangan gunakan Exa Agent berbayar tanpa persetujuan
