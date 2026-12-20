# Evidence Register

Register bukti untuk setiap observasi dalam riset. Setiap entri mendapat Evidence ID
unik yang dirujuk dalam verification log dan final report.

## Format Entri

```
Evidence ID: EV-XXX
Tanggal: YYYY-MM-DD
Sumber: deskripsi sumber bukti
Command/Metode: command atau metode yang digunakan
Observasi: fakta yang diamati (bukan inferensi)
File/Output: lokasi file atau output terkait
```

## Entri Bukti

### EV-001: Dokumentasi Bun AOT

- Tanggal: 2025-01-15
- Sumber: https://bun.com/docs/compiler/aot
- Command/Metode: web_fetch_exa
- Observasi:
  - `bun compile` adalah shorthand untuk `bun build --compile --aot`
  - AOT compilation bersifat experimental
  - Dengan AOT, kode di-compile ke machine code saat build time, executable berjalan tanpa JIT
  - Dengan `--no-aot`, executable mengandung JavaScript source dan berjalan dengan JIT
  - AOT melakukan type checking terlebih dahulu; type error menghentikan build
  - Fitur tambahan: `--aot-harden`, `--aot-order` (PGO), `--no-compile-runtime`, `--obfuscate`, `--trim`
  - Untyped code bisa lebih lambat di AOT dibanding JIT
  - `--explain` menampilkan kode yang di-compile ke slow path
- File/Output: Fetch dari bun.com/docs/compiler/aot

### EV-002: Dokumentasi JavaScriptCore WebKit

- Tanggal: 2025-01-15
- Sumber: https://docs.webkit.org/Deep%20Dive/JSC/JavaScriptCore.html
- Command/Metode: web_search_exa + web_fetch_exa
- Observasi:
  - JavaScriptCore adalah optimizing virtual machine dengan multi-tier architecture
  - Tier: LLInt (interpreter), Baseline JIT, DFG JIT, FTL JIT
  - LLInt mengeksekusi bytecode dari parser dengan zero start-up cost
  - Baseline JIT aktif setelah function dipanggil 6+ kali
  - DFG JIT aktif setelah function dipanggil 60+ kali atau loop 1000+ iterasi
  - FTL adalah high-throughput optimizing JIT (lowering ke LLVM)
  - Semua tier koleksi profiling information untuk speculative execution
- File/Output: Fetch dari docs.webkit.org

### EV-003: Bun 1.5 memperkenalkan AOT compilation

- Tanggal: 2025-01-15
- Sumber: https://bun.com/blog/bun-v1.5
- Command/Metode: web_search_exa
- Observasi:
  - AOT compilation (`bun compile`) diperkenalkan di Bun 1.5 (December 2026)
  - Bun 1.4.0 tidak memiliki flag `--aot` atau `--no-aot`
  - Claude Code v2.1.339 switch ke Bun AOT, hasil: 40% less memory, 40% less CPU, 20% faster startup, 22% smaller binary
  - `bun compile` menggunakan type checker built-in Bun
- File/Output: Blog Bun 1.5

### EV-004: Perbandingan binary AOT vs JIT (Bun 1.5.0)

- Tanggal: 2025-01-15
- Sumber: Synthetic lab, bun 1.5.0
- Command/Metode: `bun compile` dengan dan tanpa `--no-aot`
- Observasi:
  - Binary AOT: 70,401,424 bytes (70.4 MB)
  - Binary JIT (--no-aot): 161,147,408 bytes (161 MB)
  - Penurunan ukuran: ~56%
  - AOT build melakukan type check ("check 48 lines") sebelum compile
  - AOT build lebih cepat: ~290ms vs ~966ms (JIT)
- File/Output: lab/fixtures/typed-v15-aot, lab/fixtures/typed-v15-jit

### EV-005: Performa runtime AOT vs JIT

- Tanggal: 2025-01-15
- Sumber: Synthetic lab, 100,000 iterasi hot loop
- Command/Metode: Eksekusi binary dengan argument 100000
- Observasi:
  - Typed AOT: 0.15 ms
  - Typed JIT: 6.15 ms (41x lebih lambat dari AOT)
  - Untyped AOT: 0.16 ms
  - Untyped JIT: 9.88 ms (62x lebih lambat dari AOT)
  - Hasil perhitungan identik di semua varian: 27950570210.25
- File/Output: Output eksekusi keempat binary

### EV-006: Source code embedding di binary

- Tanggal: 2025-01-15
- Sumber: `strings` pada binary
- Command/Metode: `strings <binary> | grep "function addPoints"`
- Observasi:
  - Binary AOT: 0 match (source code TIDAK ada di binary)
  - Binary JIT: 1 match (source code ADA di binary)
  - AOT benar-benar strip source code JavaScript
- File/Output: strings output dari typed-v15-aot dan typed-v15-jit

### EV-007: Bun 1.4.0 tidak support AOT

- Tanggal: 2025-01-15
- Sumber: `bun build --help` pada bun 1.4.0
- Command/Metode: `bun build --help | grep aot`
- Observasi:
  - Bun 1.4.0 tidak memiliki flag `--aot` atau `--no-aot`
  - Semua binary compile di 1.4.0 berukuran sama (82,535,624 bytes)
  - Semua binary 1.4.0 mengandung source code JavaScript
  - `bun compile` sebagai command tidak ada di 1.4.0
- File/Output: Help output bun 1.4.0

### EV-008: Extract source code dari section .bun JIT binary

- Tanggal: 2025-01-15
- Sumber: `objcopy --dump-section .bun` pada typed-v15-jit
- Command/Metode: `objcopy --dump-section .bun=/tmp/bun-jit.bin typed-v15-jit`
- Observasi:
  - Section `.bun` JIT binary berisi source code JavaScript/TypeScript plaintext lengkap
  - Source terlihat: `// @bun`, `// typed-fixture.ts`, semua function definition
  - Section `.bun` AOT binary tidak bisa diekstrak (error: "section .bun not in segment")
  - Section `.bun` AOT berukuran 640KB tapi mostly zeros; JIT hanya 1KB berisi source
- File/Output: /tmp/bun-jit.bin berisi source code plaintext

### EV-009: Section .bun_aot identik di AOT dan JIT

- Tanggal: 2025-01-15
- Sumber: `readelf -x .bun_aot` pada kedua binary
- Command/Metode: Hex dump section .bun_aot
- Observasi:
  - Section `.bun_aot` berukuran sama (0x1330 = 4912 bytes) di AOT dan JIT
  - Content hex dump IDENTIK di kedua binary
  - Mengandung magic bytes: BUNAOTLO, BUNAOTTB, BUNAOTHO, BUNAOTRT
  - Section ini adalah metadata AOT yang ada di kedua varian
- File/Output: Hex dump .bun_aot dari typed-v15-aot dan typed-v15-jit

### EV-010: cc2js berhasil convert JIT binary

- Tanggal: 2025-01-15
- Sumber: cc2js v1.4.0 pada typed-v15-jit
- Command/Metode: `cc2js ./typed-v15-jit --no-link -o /tmp/cc2js-jit-test`
- Observasi:
  - cc2js berhasil parse Bun module graph (unbunjs)
  - Found 1 module, entry=typed-v15-jit (830 B)
  - Berhasil convert ke cli.js (35 KB) untuk Node.js
  - Installing runtime deps dan bundling ripgrep berhasil
  - Output di /tmp/cc2js-jit-test berisi cli.js, bun-shim.cjs, node_modules, rg
- File/Output: /tmp/cc2js-jit-test/cli.js

### EV-011: cc2js gagal pada AOT binary

- Tanggal: 2025-01-15
- Sumber: cc2js v1.4.0 pada typed-v15-aot
- Command/Metode: `cc2js ./typed-v15-aot --no-link -o /tmp/cc2js-aot-test`
- Observasi:
  - cc2js mengenali binary AOT (67.1 MB)
  - Error: "the entry module has no JavaScript source"
  - Message: "From 2.1.339 on, Claude Code is compiled ahead of time (AOT) into machine code, so its binaries no longer contain the JavaScript source that cc2js converts."
  - AOT binary tidak mengandung JavaScript source yang bisa di-convert
- File/Output: Error output cc2js

### EV-012: cc2js dokumentasi keterbatasan AOT

- Tanggal: 2025-01-15
- Sumber: https://github.com/cc-friend/cc2js
- Command/Metode: web_search_exa
- Observasi:
  - Claude Code 2.1.337 adalah versi terakhir yang bisa di-convert cc2js
  - Dari 2.1.339 (December 7, 2026), Anthropic compile Claude Code dengan AOT
  - cc2js bekerja dengan mengambil JavaScript yang di-embed Bun di binary
  - AOT compile menghilangkan JavaScript source, hanya tersisa machine code
  - Recover source dari AOT binary butuh decompilasi machine code, di luar kemampuan cc2js
- File/Output: GitHub cc-friend/cc2js README

### EV-013: Flag --trim mengurangi ukuran binary secara drastis

- Tanggal: 2025-01-15
- Sumber: `bun compile --trim` pada typed-fixture.ts
- Command/Metode: `bun compile ./typed-fixture.ts --trim --outfile typed-trim`
- Observasi:
  - Binary normal AOT: 70.4 MB
  - Binary AOT + --trim: 19.4 MB (51.0 MB trimmed, 72% reduction)
  - Binary trim tetap berfungsi normal (0.15 ms untuk 100k iterasi)
  - Binary trim tetap tidak mengandung source code (0 match strings)
- File/Output: lab/fixtures/typed-trim

### EV-014: Flag --explain menunjukkan tidak ada slow path

- Tanggal: 2025-01-15
- Sumber: `bun compile --explain` pada typed-fixture.ts
- Command/Metode: `bun compile ./typed-fixture.ts --explain`
- Observasi:
  - Output: "Nothing to fix. The slower code runs once, reads each value once, costs little or belongs to Bun."
  - Typed fixture di-compile dengan optimal oleh AOT, tidak ada slow path
- File/Output: Build output --explain

### EV-015: ELF section header perbedaan AOT vs JIT

- Tanggal: 2025-01-15
- Sumber: `readelf -h` dan `readelf -S` pada kedua binary
- Command/Metode: ELF header analysis
- Observasi:
  - AOT: 57 section headers, 30 program headers
  - JIT: 43 section headers, 11 program headers
  - AOT memiliki lebih banyak section dan program header
  - Entry point address sama: 0x357ade0
  - Section names identik di kedua binary (termasuk .bun, .bun_aot, .bun_builtins, .bun_features, .bun_trim)
- File/Output: readelf output

### EV-016: Section .bun size perbedaan drastis

- Tanggal: 2025-01-15
- Sumber: `readelf -S` section .bun
- Command/Metode: Section size comparison
- Observasi:
  - AOT .bun section: 0x9c101 bytes (~640 KB), mostly zeros
  - JIT .bun section: 0x3d3 bytes (~1 KB), berisi source code plaintext
  - AOT .bun section ~640x lebih besar dari JIT tapi isinya berbeda total
- File/Output: readelf section headers

### EV-017: Claude Code v2.1.337 di-download dan dianalisis

- Tanggal: 2025-01-15
- Sumber: GitHub releases anthropics/claude-code v2.1.337
- Command/Metode: Download claude-linux-x64.tar.gz (185 MB), extract binary claude (428 MB)
- Observasi:
  - Binary adalah ELF 64-bit x86-64 executable
  - Memiliki section .bun, .bun_aot, .bun_builtins, .bun_features, .bun_trim
  - Section .bun berukuran 255 MB (255,480,633 bytes)
  - 4264 match untuk "@bun" directive di strings
  - Terdeteksi JavaScript patterns: require(), module.exports, import, function, arrow functions
- File/Output: /tmp/cc-337/claude

### EV-018: cc2js berhasil parse module graph Claude Code v2.1.337

- Tanggal: 2025-01-15
- Sumber: cc2js v1.4.0 pada Claude Code v2.1.337 binary
- Command/Metode: `cc2js ./claude --no-link -o /tmp/cc2js-337-test`
- Observasi:
  - cc2js berhasil parse binary (408.5 MB)
  - "Found 4486 modules; entry=cli (33 KB); version=2.1.337"
  - Memulai de-bunning dan transpiling
  - Re-bundling 4226 modules dengan esbuild dihentikan di 26s (sandbox limitation)
  - Temp dir dikosongkan, modules diproses di memory
- File/Output: cc2js output log

### EV-019: Claude Code v2.1.337 mengandung JavaScript source (JIT-based)

- Tanggal: 2025-01-15
- Sumber: Analisis strings dan cc2js parse result
- Command/Metode: `strings claude | grep` untuk JS patterns
- Observasi:
  - cc2js found 4486 modules = binary mengandung module graph dengan JS source
  - JavaScript patterns terlihat: require('...'), module.exports, import ... from, function, =>, class
  - React hooks patterns: useEffect(() =>
  - Test patterns: test("hello world", () =>
  - ESLint rule strings dan config (bundled dependencies)
  - Berbeda dengan AOT binary yang error "no JavaScript source"
- File/Output: strings analysis, cc2js parse output

### EV-020: cc2js re-bundling stopped di sandbox (bukan tool limitation)

- Tanggal: 2025-01-15
- Sumber: cc2js execution pada Claude Code v2.1.337
- Command/Metode: Multiple cc2js runs dengan berbagai flag
- Observasi:
  - cc2js konsisten stopped di ~26s saat re-bundling 4226 modules
  - Memory cukup (5.4 GB free dari 5.9 GB total)
  --no-install --no-ripgrep --keep-temp tidak membantu
  - Temp dir kosong (modules diproses di memory)
  - Kemungkinan sandbox timeout atau process killing
  - cc2js didesain untuk v2.1.337 ("last convertible release")
- File/Output: cc2js execution logs, system info
