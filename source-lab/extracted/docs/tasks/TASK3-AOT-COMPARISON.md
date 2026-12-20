# Task 3: AOT Binary (v2.1.339) vs JIT Binary (v2.1.337) Comparison

## Tujuan

Download Claude Code v2.1.339 (AOT) dan bandingkan dengan v2.1.337 (JIT) untuk memvalidasi temuan riset tentang AOT compilation.

## Binary Comparison

| Aspek | v2.1.337 (JIT) | v2.1.339 (AOT) | Perubahan |
|-------|---------------|----------------|-----------|
| Total size | 428,303,648 B (428 MB) | 294,691,688 B (294 MB) | **-134 MB (-31%)** |
| .bun section | 254,484,793 B (254 MB) | 205,364,531 B (205 MB) | -49 MB |
| .text section(s) | 138,992,973 B (139 MB) | ~60.5 MB (4 sections) | -78 MB |
| Section headers | 49 | 55 | +6 |
| Build ID | f23f6c3e... | 6c611db3... | Different |

## JavaScript Source Code Comparison

| Metric | v2.1.337 (JIT) | v2.1.339 (AOT) |
|--------|---------------|----------------|
| `require(` / `module.exports` / `function ` matches | 543 | 62 |
| `@bun` directive matches | 4,264 | 20 |

**Kesimpulan**: AOT binary memiliki **jauh lebih sedikit** JavaScript source code. Yang tersisa (62 matches) adalah polyfill/library strings, bukan application source code.

## Section Analysis

### v2.1.337 (JIT) - Single .text Section

```
[23] .text: 0x082d954d bytes (139 MB)  ← JIT engine + compiled code
[39] .bun:  0x0f3a5339 bytes (254 MB)  ← JavaScript source code (plaintext)
```

### v2.1.339 (AOT) - Multiple .text Sections

```
[23] .text:  0x00000600 bytes (1.5 KB)   ← Stub
[51] .text:  0x00c6f000 bytes (12.8 MB)  ← AOT compiled code
[52] .text:  0x00212000 bytes (2.1 MB)   ← AOT compiled code
[53] .text:  0x02beec2d bytes (45.6 MB)  ← AOT compiled code
[39] .bun:   0x0c689e33 bytes (205 MB)   ← Static heap layout (bukan source)
```

Total .text AOT: ~60.5 MB (vs 139 MB JIT)

## Sample JS Patterns di AOT Binary

Yang tersisa di AOT binary adalah polyfill/library strings:
```
(function (executor)
@throwTypeError("Promise constructor takes a function argument");
(function (disposeCapability, value, isAsync)
(function (value, onAsyncDispose)
...
```

Ini adalah **bukan application source code**, tapi library/polyfill strings yang ikut ter-bundle.

## Validasi Temuan Riset

Temuan ini **memvalidasi** hasil riset sebelumnya:

1. **AOT mengurangi ukuran binary secara signifikan**: -31% (428 MB → 294 MB)
2. **AOT menghilangkan JavaScript source code**: @bun directives turun dari 4264 ke 20
3. **AOT mengganti JIT engine dengan AOT-compiled machine code**: .text sections berbeda struktur
4. **Source code tidak bisa diekstrak dari AOT binary**: Hanya polyfill strings yang tersisa

## Implikasi Keamanan

| Aspek | JIT (v2.1.337) | AOT (v2.1.339+) |
|-------|---------------|-----------------|
| Source code extraction | **Mungkin** (cc2js berhasil parse 4486 modules) | **Tidak mungkin** (hanya machine code) |
| Binary size | 428 MB | 294 MB |
| Performance | JIT warmup required | AOT ready-to-run |
| Security | Source code rentan | Source code terlindungi |

## File Output

- `/tmp/cc-337/claude` - JIT binary (428 MB)
- `/tmp/cc-339/claude` - AOT binary (294 MB)
