# Verification Log

Log verifikasi untuk setiap command, eksperimen, dan pemeriksaan yang dilakukan
selama riset. Setiap entri mencatat command, output, dan hasil verifikasi.

## Format Entri

```
## VV-XXX: Judul Verifikasi

- Tanggal: YYYY-MM-DD
- Command: command yang dijalankan
- Output: output atau hasil
- Status: BERHASIL / GAGAL / TERTUNDA
- Evidence ID: referensi ke evidence register (jika ada)
- Catatan: catatan tambahan
```

## Entri Verifikasi

### VV-001: Cek versi Bun awal

- Tanggal: 2025-01-15
- Command: `bun --version`
- Output: `1.4.0`
- Status: BERHASIL
- Evidence ID: EV-007
- Catatan: Bun 1.4.0 tidak support AOT, perlu upgrade ke 1.5

### VV-002: Upgrade Bun ke 1.5.0

- Tanggal: 2025-01-15
- Command: `curl -fsSL https://bun.sh/install | bash`
- Output: "bun was installed successfully to ~/.bun/bin/bun", version 1.5.0
- Status: BERHASIL
- Evidence ID: EV-003
- Catatan: Bun 1.5.0 berhasil terinstall

### VV-003: Compile fixture dengan Bun 1.4.0 (sebelum upgrade)

- Tanggal: 2025-01-15
- Command: `bun build --compile` dengan dan tanpa `--no-aot`
- Output: Semua binary berukuran sama 82,535,624 bytes, MD5 berbeda tapi section headers identik
- Status: BERHASIL
- Evidence ID: EV-007
- Catatan: Bun 1.4.0 tidak memiliki AOT, semua binary sama strukturnya

### VV-004: Compile typed fixture dengan AOT (Bun 1.5.0)

- Tanggal: 2025-01-15
- Command: `bun compile ./typed-fixture.ts --outfile typed-v15-aot`
- Output: "[290ms] compile typed-v15-aot 70.4 MB, build id 25c18ced..."
- Status: BERHASIL
- Evidence ID: EV-004
- Catatan: AOT compile termasuk type check step

### VV-005: Compile typed fixture dengan --no-aot (Bun 1.5.0)

- Tanggal: 2025-01-15
- Command: `bun compile --no-aot ./typed-fixture.ts --outfile typed-v15-jit`
- Output: "[966ms] compile typed-v15-jit"
- Status: BERHASIL
- Evidence ID: EV-004
- Catatan: JIT binary lebih besar (161 MB) dan lebih lambat build

### VV-006: Perbandingan performa runtime

- Tanggal: 2025-01-15
- Command: Eksekusi keempat binary dengan argument 100000
- Output:
  - typed-v15-aot: 0.15 ms
  - typed-v15-jit: 6.15 ms
  - untyped-v15-aot: 0.16 ms
  - untyped-v15-jit: 9.88 ms
- Status: BERHASIL
- Evidence ID: EV-005
- Catatan: AOT 41-62x lebih cepat dari JIT pada hot loop

### VV-007: Cek source code di binary dengan strings

- Tanggal: 2025-01-15
- Command: `strings <binary> | grep "function addPoints"`
- Output: AOT: 0 match, JIT: 1 match
- Status: BERHASIL
- Evidence ID: EV-006
- Catatan: AOT strip source code, JIT embed source

### VV-008: Extract section .bun dari JIT binary

- Tanggal: 2025-01-15
- Command: `objcopy --dump-section .bun=/tmp/bun-jit.bin typed-v15-jit`
- Output: Berhasil extract, berisi source code plaintext lengkap
- Status: BERHASIL
- Evidence ID: EV-008
- Catatan: Source code bisa dipulihkan dari JIT binary

### VV-009: Extract section .bun dari AOT binary

- Tanggal: 2025-01-15
- Command: `objcopy --dump-section .bun=/tmp/bun-aot.bin typed-v15-aot`
- Output: Error: "section .bun not in segment", "file format not recognized"
- Status: GAGAL
- Evidence ID: EV-008
- Catatan: Section .bun AOT tidak bisa diekstrak dengan objcopy

### VV-010: Hex dump section .bun_aot

- Tanggal: 2025-01-15
- Command: `readelf -x .bun_aot <binary>` pada AOT dan JIT
- Output: Hex dump IDENTIK di kedua binary, mengandung magic BUNAOTLO, BUNAOTTB, etc
- Status: BERHASIL
- Evidence ID: EV-009
- Catatan: Section .bun_aot adalah metadata yang sama di kedua varian

### VV-011: Install cc2js

- Tanggal: 2025-01-15
- Command: `bun add -g cc2js`
- Output: "installed cc2js@1.4.0 with binaries: cc2js"
- Status: BERHASIL
- Evidence ID: EV-010
- Catatan: cc2js v1.4.0 terinstall

### VV-012: Test cc2js pada JIT binary

- Tanggal: 2025-01-15
- Command: `cc2js ./typed-v15-jit --no-link -o /tmp/cc2js-jit-test`
- Output: "✓ Converted Claude Code ./typed-v15-jit → /tmp/cc2js-jit-test"
- Status: BERHASIL
- Evidence ID: EV-010
- Catatan: Source code JIT berhasil dipulihkan menjadi cli.js

### VV-013: Test cc2js pada AOT binary

- Tanggal: 2025-01-15
- Command: `cc2js ./typed-v15-aot --no-link -o /tmp/cc2js-aot-test`
- Output: "✗ the entry module has no JavaScript source. From 2.1.339 on, Claude Code is compiled ahead of time (AOT)"
- Status: GAGAL (expected)
- Evidence ID: EV-011
- Catatan: AOT binary tidak mengandung JavaScript source, cc2js tidak bisa convert

### VV-014: Test flag --trim

- Tanggal: 2025-01-15
- Command: `bun compile ./typed-fixture.ts --trim --outfile typed-trim`
- Output: "compile typed-trim 19.4 MB (51.0 MB trimmed)"
- Status: BERHASIL
- Evidence ID: EV-013
- Catatan: --trim mengurangi ukuran dari 70.4 MB ke 19.4 MB (72% reduction)

### VV-015: Test flag --explain

- Tanggal: 2025-01-15
- Command: `bun compile ./typed-fixture.ts --explain`
- Output: "Nothing to fix. The slower code runs once..."
- Status: BERHASIL
- Evidence ID: EV-014
- Catatan: Typed fixture tidak memiliki slow path

### VV-016: ELF header analysis

- Tanggal: 2025-01-15
- Command: `readelf -h` dan `readelf -S` pada AOT dan JIT
- Output: AOT: 57 sections, 30 program headers; JIT: 43 sections, 11 program headers
- Status: BERHASIL
- Evidence ID: EV-015
- Catatan: Struktur ELF berbeda signifikan antara AOT dan JIT

### VV-017: Search tool RE (unbun, bun-aot-decompiler)

- Tanggal: 2025-01-15
- Command: `bun add -g unbun`
- Output: "error: GET https://registry.npmjs.org/unbun - 404"
- Status: GAGAL
- Evidence ID: -
- Catatan: Package unbun tidak tersedia di npm registry publik

### VV-018: Download Claude Code v2.1.337

- Tanggal: 2025-01-15
- Command: `curl -sL "https://github.com/anthropics/claude-code/releases/download/v2.1.337/claude-linux-x64.tar.gz"`
- Output: Download 185 MB tarball, extract binary claude 428 MB
- Status: BERHASIL
- Evidence ID: EV-017
- Catatan: Binary dari GitHub releases official

### VV-019: Analisis strings Claude Code v2.1.337

- Tanggal: 2025-01-15
- Command: `strings claude | grep` untuk JS patterns, @bun, section headers
- Output: 4264 match @bun, JS patterns terdeteksi (require, module.exports, import, function), section .bun 255 MB
- Status: BERHASIL
- Evidence ID: EV-017, EV-019
- Catatan: Binary mengandung JavaScript source (JIT-based)

### VV-020: Extract section .bun Claude Code v2.1.337

- Tanggal: 2025-01-15
- Command: `objcopy --dump-section .bun=/tmp/claude-337-bun.bin claude`
- Output: Berhasil extract 255,480,633 bytes
- Status: BERHASIL
- Evidence ID: EV-017
- Catatan: Section .bun berisi serialized module data

### VV-021: Test cc2js pada Claude Code v2.1.337

- Tanggal: 2025-01-15
- Command: `cc2js ./claude --no-link -o /tmp/cc2js-337-test`
- Output: "Found 4486 modules; entry=cli (33 KB); version=2.1.337" then stopped at 26s during re-bundling
- Status: PARSIAL (parse berhasil, re-bundling stopped)
- Evidence ID: EV-018, EV-020
- Catatan: Module graph parse berhasil, full recovery belum terverifikasi karena sandbox limitation

### VV-022: cc2js dengan flag --no-install --no-ripgrep --keep-temp

- Tanggal: 2025-01-15
- Command: `cc2js ./claude --no-link --no-install --no-ripgrep --keep-temp -o /tmp/cc2js-337-test3`
- Output: Sama, stopped di 26s, temp dir kosong
- Status: PARSIAL
- Evidence ID: EV-020
- Catatan: Flag tidak membantu, modules diproses di memory bukan disk
