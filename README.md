# Byva Lab Studio

**Laboratorium Reverse Engineering & Analisis Source Code**

> Laboratorium riset untuk reverse engineering binary applications, ekstraksi source code, dan analisis fitur.

---

## Tentang

Repo ini adalah **Byva Lab Studio**, sebuah laboratorium riset yang fokus pada:
- Reverse engineering binary applications
- Ekstraksi source code dari compiled binaries
- Pemetaan dan analisis fitur
- Perbandingan kompilasi AOT vs JIT

Saat ini fokus pada **Claude Code** (Anthropic), menganalisis binary v2.1.337 (JIT) dan v2.1.339 (AOT).

## Riset Saat Ini: Claude Code

### Target

- **Claude Code v2.1.337** (berbasis JIT) - binary 428 MB
- **Claude Code v2.1.339** (berbasis AOT) - binary 294 MB

### Metodologi

1. **Ekstraksi Binary**: Ekstrak section .bun menggunakan objcopy
2. **Parsing Chunk**: Parse 4229 chunk, ekstrak 1211 dengan kode JS
3. **Ekstraksi Function**: Ekstrak 300 fungsi, 300 class
4. **Pemetaan Fitur**: Petakan 22 kategori fitur
5. **Pencarian Berbasis Round**: 100+ round analisis mendalam
6. **Dokumentasi**: Pemetaan lengkap fitur, perintah, dan sistem

### Tools yang Digunakan

| Tool | Fungsi |
|------|--------|
| Bun 1.5.0 | Runtime & kompilasi |
| cc2js 1.4.0 | Konverter binary Bun ke Node.js |
| objcopy | Ekstraksi section ELF |
| readelf | Analisis header ELF |
| Python | Script analisis kustom |
| Exa | Pencarian web & dokumentasi |

### Hasil

| Metrik | Nilai |
|--------|-------|
| Round selesai | 100+ |
| Chunk diekstrak | 1211 (16 MB) |
| String unik | 69.280+ |
| Identifier unik | 87.189 |
| Kategori fitur | 22 |
| Slash command | 1251 |
| Flag CLI | 1848 |
| Variabel environment | 1025 |
| Feature flag | 5067 |

## Struktur Repository

```
cc-aot/
├── README.md                  # File ini
├── docs/
│   ├── METODOLOGI.md          # Dokumentasi metodologi
│   ├── research-plan.md       # Rencana riset
│   ├── evidence-register.md   # Register bukti
│   ├── verification-log.md    # Log verifikasi
│   └── final-report.md        # Laporan akhir
└── source-lab/
    └── extracted/
        ├── README.md          # Indeks file hasil ekstraksi
        ├── docs/              # Semua dokumentasi
        │   ├── tasks/         # Dokumentasi Task 1-3
        │   ├── rounds/        # Dokumentasi ROUND1-10
        │   ├── ROUNDS-1-100-SUMMARY.md
        │   ├── CLAUDE-CODE-FEATURE-MAP.md
        │   ├── CLAUDE-CODE-COMPLETE-MAPPING.md
        │   ├── DEEP-RESEARCH-VERIFICATION.md
        │   ├── SOURCE-GROUPS.md
        │   ├── ROUND-CHECK-PLAN.md
        │   ├── ROUND-CHECK-BATCH5.md
        │   ├── HIDDEN-FEATURES-CHECK.md
        │   └── ... (semua file .md)
        ├── source/            # File source TypeScript
        ├── raw/               # JavaScript hasil ekstraksi mentah
        └── chunks/            # 1211 chunk hasil ekstraksi (16 MB)
```

## Dokumentasi Utama

| File | Deskripsi |
|------|-----------|
| `docs/METODOLOGI.md` | Metodologi lengkap dan tools yang digunakan |
| `source-lab/extracted/docs/ROUNDS-1-100-SUMMARY.md` | Ringkasan 100 round |
| `source-lab/extracted/docs/CLAUDE-CODE-FEATURE-MAP.md` | Pemetaan fitur (22 kategori) |
| `source-lab/extracted/docs/CLAUDE-CODE-COMPLETE-MAPPING.md` | Pemetaan lengkap (fitur, perintah, sistem) |
| `source-lab/extracted/docs/DEEP-RESEARCH-VERIFICATION.md` | Verifikasi vs dokumentasi resmi |
| `source-lab/extracted/docs/SOURCE-GROUPS.md` | Organisasi source code |
| `source-lab/extracted/docs/ROUND-CHECK-PLAN.md` | Rencana pengecekan round |

## Ringkasan Temuan

### Arsitektur Claude Code

- **Runtime**: Bun (JavaScriptCore)
- **Framework UI**: Ink (React untuk CLI) + Yoga Layout
- **Kompilasi**: JIT (v2.1.337) atau AOT (v2.1.339+)
- **Protocol**: MCP (Model Context Protocol)

### Penemuan Kunci

1. **ultracode = ultraplan**: Terverifikasi, fitur orkestrasi workflow otomatis
2. **1251 slash command**: Daftar perintah lengkap hasil ekstraksi
3. **1848 flag CLI**: Inventori flag lengkap
4. **1025 variabel environment**: Inventori env var lengkap
5. **5067 feature flag**: Flag tengu_* untuk A/B testing
6. **AOT lebih aman**: Source code tidak dapat dipulihkan dari binary AOT

### Perbandingan AOT vs JIT

| Aspek | JIT (v2.1.337) | AOT (v2.1.339) |
|-------|----------------|----------------|
| Ukuran | 428 MB | 294 MB (-31%) |
| Source code | Plaintext di .bun | Tidak ada |
| Kompatibel cc2js | Ya | Tidak |
| Keamanan | Source dapat dipulihkan | Source terlindungi |

## Lisensi

Ini adalah proyek riset untuk tujuan edukasi dan analisis.
File binary milik pemiliknya masing-masing (Anthropic untuk Claude Code).

## Kontak

**Byva Lab Studio**
GitHub: https://github.com/val-alpha

---

*Terakhir diperbarui: 2025*
