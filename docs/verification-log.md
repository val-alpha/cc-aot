# Verification Log

Verification log for each command, experiment, and check performed
during the research. Each entry records command, output, and verification result.

## Entry Format

```
## VV-XXX: Verification Title

- Date: YYYY-MM-DD
- Command: command executed
- Output: output or result
- Status: SUCCESS / FAILED / PENDING
- Evidence ID: reference to evidence register (if any)
- Notes: additional notes
```

## Verification Entries

### VV-001: Initial Bun version check

- Date: 2025-01-15
- Command: `bun --version`
- Output: `1.4.0`
- Status: SUCCESS
- Evidence ID: EV-007
- Notes: Bun 1.4.0 does not support AOT, needs upgrade to 1.5

### VV-002: Upgrade Bun to 1.5.0

- Date: 2025-01-15
- Command: `curl -fsSL https://bun.sh/install | bash`
- Output: "bun was installed successfully to ~/.bun/bin/bun", version 1.5.0
- Status: SUCCESS
- Evidence ID: EV-003
- Notes: Bun 1.5.0 installed successfully

### VV-003: Compile fixture with Bun 1.4.0 (before upgrade)

- Date: 2025-01-15
- Command: `bun build --compile` with and without `--no-aot`
- Output: All binaries same size 82,535,624 bytes, different MD5 but identical section headers
- Status: SUCCESS
- Evidence ID: EV-007
- Notes: Bun 1.4.0 has no AOT, all binaries same structure

### VV-004: Compile typed fixture with AOT (Bun 1.5.0)

- Date: 2025-01-15
- Command: `bun compile ./typed-fixture.ts --outfile typed-v15-aot`
- Output: "[290ms] compile typed-v15-aot 70.4 MB, build id 25c18ced..."
- Status: SUCCESS
- Evidence ID: EV-004
- Notes: AOT compile includes type check step

### VV-005: Compile typed fixture with --no-aot (Bun 1.5.0)

- Date: 2025-01-15
- Command: `bun compile --no-aot ./typed-fixture.ts --outfile typed-v15-jit`
- Output: "[966ms] compile typed-v15-jit"
- Status: SUCCESS
- Evidence ID: EV-004
- Notes: JIT binary larger (161 MB) and slower build

### VV-006: Runtime performance comparison

- Date: 2025-01-15
- Command: Execute all four binaries with argument 100000
- Output:
  - typed-v15-aot: 0.15 ms
  - typed-v15-jit: 6.15 ms
  - untyped-v15-aot: 0.16 ms
  - untyped-v15-jit: 9.88 ms
- Status: SUCCESS
- Evidence ID: EV-005
- Notes: AOT 41-62x faster than JIT on hot loop

### VV-007: Check source code in binary with strings

- Date: 2025-01-15
- Command: `strings <binary> | grep "function addPoints"`
- Output: AOT: 0 match, JIT: 1 match
- Status: SUCCESS
- Evidence ID: EV-006
- Notes: AOT strips source code, JIT embeds source

### VV-008: Extract .bun section from JIT binary

- Date: 2025-01-15
- Command: `objcopy --dump-section .bun=/tmp/bun-jit.bin typed-v15-jit`
- Output: Successfully extracted, contains complete plaintext source code
- Status: SUCCESS
- Evidence ID: EV-008
- Notes: Source code can be recovered from JIT binary

### VV-009: Extract .bun section from AOT binary

- Date: 2025-01-15
- Command: `objcopy --dump-section .bun=/tmp/bun-aot.bin typed-v15-aot`
- Output: Error: "section .bun not in segment", "file format not recognized"
- Status: FAILED
- Evidence ID: EV-008
- Notes: AOT .bun section cannot be extracted with objcopy

### VV-010: Hex dump .bun_aot section

- Date: 2025-01-15
- Command: `readelf -x .bun_aot <binary>` on AOT and JIT
- Output: Hex dump IDENTICAL in both binaries, contains magic BUNAOTLO, BUNAOTTB, etc
- Status: SUCCESS
- Evidence ID: EV-009
- Notes: .bun_aot section is same metadata in both variants

### VV-011: Install cc2js

- Date: 2025-01-15
- Command: `bun add -g cc2js`
- Output: "installed cc2js@1.4.0 with binaries: cc2js"
- Status: SUCCESS
- Evidence ID: EV-010
- Notes: cc2js v1.4.0 installed

### VV-012: Test cc2js on JIT binary

- Date: 2025-01-15
- Command: `cc2js ./typed-v15-jit --no-link -o /tmp/cc2js-jit-test`
- Output: "✓ Converted Claude Code ./typed-v15-jit → /tmp/cc2js-jit-test"
- Status: SUCCESS
- Evidence ID: EV-010
- Notes: JIT source code successfully recovered to cli.js

### VV-013: Test cc2js on AOT binary

- Date: 2025-01-15
- Command: `cc2js ./typed-v15-aot --no-link -o /tmp/cc2js-aot-test`
- Output: "✗ the entry module has no JavaScript source. From 2.1.339 on, Claude Code is compiled ahead of time (AOT)"
- Status: FAILED (expected)
- Evidence ID: EV-011
- Notes: AOT binary does not contain JavaScript source, cc2js cannot convert

### VV-014: Test --trim flag

- Date: 2025-01-15
- Command: `bun compile ./typed-fixture.ts --trim --outfile typed-trim`
- Output: "compile typed-trim 19.4 MB (51.0 MB trimmed)"
- Status: SUCCESS
- Evidence ID: EV-013
- Notes: --trim reduces size from 70.4 MB to 19.4 MB (72% reduction)

### VV-015: Test --explain flag

- Date: 2025-01-15
- Command: `bun compile ./typed-fixture.ts --explain`
- Output: "Nothing to fix. The slower code runs once..."
- Status: SUCCESS
- Evidence ID: EV-014
- Notes: Typed fixture has no slow path

### VV-016: ELF header analysis

- Date: 2025-01-15
- Command: `readelf -h` and `readelf -S` on AOT and JIT
- Output: AOT: 57 sections, 30 program headers; JIT: 43 sections, 11 program headers
- Status: SUCCESS
- Evidence ID: EV-015
- Notes: ELF structure differs significantly between AOT and JIT

### VV-017: Search RE tool (unbun, bun-aot-decompiler)

- Date: 2025-01-15
- Command: `bun add -g unbun`
- Output: "error: GET https://registry.npmjs.org/unbun - 404"
- Status: FAILED
- Evidence ID: -
- Notes: unbun package not available in public npm registry

### VV-018: Download Claude Code v2.1.337

- Date: 2025-01-15
- Command: `curl -sL "https://github.com/anthropics/claude-code/releases/download/v2.1.337/claude-linux-x64.tar.gz"`
- Output: Downloaded 185 MB tarball, extracted claude binary 428 MB
- Status: SUCCESS
- Evidence ID: EV-017
- Notes: Binary from official GitHub releases

### VV-019: Strings analysis Claude Code v2.1.337

- Date: 2025-01-15
- Command: `strings claude | grep` for JS patterns, @bun, section headers
- Output: 4264 @bun matches, JS patterns detected (require, module.exports, import, function), .bun section 255 MB
- Status: SUCCESS
- Evidence ID: EV-017, EV-019
- Notes: Binary contains JavaScript source (JIT-based)

### VV-020: Extract .bun section Claude Code v2.1.337

- Date: 2025-01-15
- Command: `objcopy --dump-section .bun=/tmp/claude-337-bun.bin claude`
- Output: Successfully extracted 255,480,633 bytes
- Status: SUCCESS
- Evidence ID: EV-017
- Notes: .bun section contains serialized module data

### VV-021: Test cc2js on Claude Code v2.1.337

- Date: 2025-01-15
- Command: `cc2js ./claude --no-link -o /tmp/cc2js-337-test`
- Output: "Found 4486 modules; entry=cli (33 KB); version=2.1.337" then stopped at 26s during re-bundling
- Status: PARTIAL (parse succeeded, re-bundling stopped)
- Evidence ID: EV-018, EV-020
- Notes: Module graph parse succeeded, full recovery not yet verified due to sandbox limitation

### VV-022: cc2js with --no-install --no-ripgrep --keep-temp flags

- Date: 2025-01-15
- Command: `cc2js ./claude --no-link --no-install --no-ripgrep --keep-temp -o /tmp/cc2js-337-test3`
- Output: Same, stopped at 26s, temp dir empty
- Status: PARTIAL
- Evidence ID: EV-020
- Notes: Flags did not help, modules processed in memory not disk
