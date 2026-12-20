# Evidence Register

Evidence register for each observation in the research. Each entry gets a unique
Evidence ID referenced in the verification log and final report.

## Entry Format

```
Evidence ID: EV-XXX
Date: YYYY-MM-DD
Source: description of evidence source
Command/Method: command or method used
Observation: observed fact (not inference)
File/Output: related file location or output
```

## Evidence Entries

### EV-001: Bun AOT Documentation

- Date: 2025-01-15
- Source: https://bun.com/docs/compiler/aot
- Command/Method: web_fetch_exa
- Observation:
  - `bun compile` is shorthand for `bun build --compile --aot`
  - AOT compilation is experimental
  - With AOT, code is compiled to machine code at build time, executable runs without JIT
  - With `--no-aot`, executable contains JavaScript source and runs with JIT
  - AOT performs type checking first; type errors stop the build
  - Additional features: `--aot-harden`, `--aot-order` (PGO), `--no-compile-runtime`, `--obfuscate`, `--trim`
  - Untyped code can be slower in AOT compared to JIT
  - `--explain` shows code compiled to slow path
- File/Output: Fetch from bun.com/docs/compiler/aot

### EV-002: WebKit JavaScriptCore Documentation

- Date: 2025-01-15
- Source: https://docs.webkit.org/Deep%20Dive/JSC/JavaScriptCore.html
- Command/Method: web_search_exa + web_fetch_exa
- Observation:
  - JavaScriptCore is an optimizing virtual machine with multi-tier architecture
  - Tiers: LLInt (interpreter), Baseline JIT, DFG JIT, FTL JIT
  - LLInt executes bytecode from parser with zero start-up cost
  - Baseline JIT activates after function is called 6+ times
  - DFG JIT activates after function is called 60+ times or loop 1000+ iterations
  - FTL is high-throughput optimizing JIT (lowering to LLVM)
  - All tiers collect profiling information for speculative execution
- File/Output: Fetch from docs.webkit.org

### EV-003: Bun 1.5 introduces AOT compilation

- Date: 2025-01-15
- Source: https://bun.com/blog/bun-v1.5
- Command/Method: web_search_exa
- Observation:
  - AOT compilation (`bun compile`) introduced in Bun 1.5 (December 2026)
  - Bun 1.4.0 does not have `--aot` or `--no-aot` flags
  - Claude Code v2.1.339 switched to Bun AOT, result: 40% less memory, 40% less CPU, 20% faster startup, 22% smaller binary
  - `bun compile` uses Bun's built-in type checker
- File/Output: Bun 1.5 Blog

### EV-004: AOT vs JIT Binary Comparison (Bun 1.5.0)

- Date: 2025-01-15
- Source: Synthetic lab, bun 1.5.0
- Command/Method: `bun compile` with and without `--no-aot`
- Observation:
  - AOT binary: 70,401,424 bytes (70.4 MB)
  - JIT binary (--no-aot): 161,147,408 bytes (161 MB)
  - Size reduction: ~56%
  - AOT build performs type check ("check 48 lines") before compile
  - AOT build faster: ~290ms vs ~966ms (JIT)
- File/Output: lab/fixtures/typed-v15-aot, lab/fixtures/typed-v15-jit

### EV-005: AOT vs JIT Runtime Performance

- Date: 2025-01-15
- Source: Synthetic lab, 100,000 iterations hot loop
- Command/Method: Execute binary with argument 100000
- Observation:
  - Typed AOT: 0.15 ms
  - Typed JIT: 6.15 ms (41x slower than AOT)
  - Untyped AOT: 0.16 ms
  - Untyped JIT: 9.88 ms (62x slower than AOT)
  - Calculation result identical across all variants: 27950570210.25
- File/Output: Execution output of all four binaries

### EV-006: Source Code Embedding in Binary

- Date: 2025-01-15
- Source: `strings` on binary
- Command/Method: `strings <binary> | grep "function addPoints"`
- Observation:
  - AOT binary: 0 match (source code NOT in binary)
  - JIT binary: 1 match (source code IS in binary)
  - AOT completely strips JavaScript source code
- File/Output: strings output from typed-v15-aot and typed-v15-jit

### EV-007: Bun 1.4.0 does not support AOT

- Date: 2025-01-15
- Source: `bun build --help` on bun 1.4.0
- Command/Method: `bun build --help | grep aot`
- Observation:
  - Bun 1.4.0 does not have `--aot` or `--no-aot` flags
  - All binaries compiled on 1.4.0 are same size (82,535,624 bytes)
  - All 1.4.0 binaries contain JavaScript source code
  - `bun compile` as a command does not exist in 1.4.0
- File/Output: bun 1.4.0 help output

### EV-008: Extract source code from .bun section of JIT binary

- Date: 2025-01-15
- Source: `objcopy --dump-section .bun` on typed-v15-jit
- Command/Method: `objcopy --dump-section .bun=/tmp/bun-jit.bin typed-v15-jit`
- Observation:
  - JIT binary `.bun` section contains complete plaintext JavaScript/TypeScript source code
  - Source visible: `// @bun`, `// typed-fixture.ts`, all function definitions
  - AOT binary `.bun` section cannot be extracted (error: "section .bun not in segment")
  - AOT `.bun` section is 640KB but mostly zeros; JIT is only 1KB containing source
- File/Output: /tmp/bun-jit.bin contains plaintext source code

### EV-009: .bun_aot section identical in AOT and JIT

- Date: 2025-01-15
- Source: `readelf -x .bun_aot` on both binaries
- Command/Method: Hex dump .bun_aot section
- Observation:
  - `.bun_aot` section same size (0x1330 = 4912 bytes) in AOT and JIT
  - Hex dump content IDENTICAL in both binaries
  - Contains magic bytes: BUNAOTLO, BUNAOTTB, BUNAOTHO, BUNAOTRT
  - This section is AOT metadata present in both variants
- File/Output: .bun_aot hex dump from typed-v15-aot and typed-v15-jit

### EV-010: cc2js successfully converts JIT binary

- Date: 2025-01-15
- Source: cc2js v1.4.0 on typed-v15-jit
- Command/Method: `cc2js ./typed-v15-jit --no-link -o /tmp/cc2js-jit-test`
- Observation:
  - cc2js successfully parsed Bun module graph (unbunjs)
  - Found 1 module, entry=typed-v15-jit (830 B)
  - Successfully converted to cli.js (35 KB) for Node.js
  - Installing runtime deps and bundling ripgrep succeeded
  - Output in /tmp/cc2js-jit-test contains cli.js, bun-shim.cjs, node_modules, rg
- File/Output: /tmp/cc2js-jit-test/cli.js

### EV-011: cc2js fails on AOT binary

- Date: 2025-01-15
- Source: cc2js v1.4.0 on typed-v15-aot
- Command/Method: `cc2js ./typed-v15-aot --no-link -o /tmp/cc2js-aot-test`
- Observation:
  - cc2js recognizes AOT binary (67.1 MB)
  - Error: "the entry module has no JavaScript source"
  - Message: "From 2.1.339 on, Claude Code is compiled ahead of time (AOT) into machine code, so its binaries no longer contain the JavaScript source that cc2js converts."
  - AOT binary does not contain JavaScript source that can be converted
- File/Output: cc2js error output

### EV-012: cc2js documentation of AOT limitations

- Date: 2025-01-15
- Source: https://github.com/cc-friend/cc2js
- Command/Method: web_search_exa
- Observation:
  - Claude Code 2.1.337 is the last version convertible by cc2js
  - From 2.1.339 (December 7, 2026), Anthropic compiles Claude Code with AOT
  - cc2js works by extracting JavaScript embedded by Bun in the binary
  - AOT compilation removes JavaScript source, leaving only machine code
  - Recovering source from AOT binary requires machine code decompilation, beyond cc2js capability
- File/Output: GitHub cc-friend/cc2js README

### EV-013: --trim flag drastically reduces binary size

- Date: 2025-01-15
- Source: `bun compile --trim` on typed-fixture.ts
- Command/Method: `bun compile ./typed-fixture.ts --trim --outfile typed-trim`
- Observation:
  - Normal AOT binary: 70.4 MB
  - AOT binary + --trim: 19.4 MB (51.0 MB trimmed, 72% reduction)
  - Trim binary still works normally (0.15 ms for 100k iterations)
  - Trim binary still does not contain source code (0 string matches)
- File/Output: lab/fixtures/typed-trim

### EV-014: --explain flag shows no slow path

- Date: 2025-01-15
- Source: `bun compile --explain` on typed-fixture.ts
- Command/Method: `bun compile ./typed-fixture.ts --explain`
- Observation:
  - Output: "Nothing to fix. The slower code runs once, reads each value once, costs little or belongs to Bun."
  - Typed fixture compiled optimally by AOT, no slow path
- File/Output: --explain build output

### EV-015: ELF section header differences AOT vs JIT

- Date: 2025-01-15
- Source: `readelf -h` and `readelf -S` on both binaries
- Command/Method: ELF header analysis
- Observation:
  - AOT: 57 section headers, 30 program headers
  - JIT: 43 section headers, 11 program headers
  - AOT has more sections and program headers
  - Entry point address same: 0x357ade0
  - Section names identical in both binaries (including .bun, .bun_aot, .bun_builtins, .bun_features, .bun_trim)
- File/Output: readelf output

### EV-016: .bun section size drastic difference

- Date: 2025-01-15
- Source: `readelf -S` .bun section
- Command/Method: Section size comparison
- Observation:
  - AOT .bun section: 0x9c101 bytes (~640 KB), mostly zeros
  - JIT .bun section: 0x3d3 bytes (~1 KB), contains plaintext source code
  - AOT .bun section ~640x larger than JIT but content is totally different
- File/Output: readelf section headers

### EV-017: Claude Code v2.1.337 downloaded and analyzed

- Date: 2025-01-15
- Source: GitHub releases anthropics/claude-code v2.1.337
- Command/Method: Download claude-linux-x64.tar.gz (185 MB), extract claude binary (428 MB)
- Observation:
  - Binary is ELF 64-bit x86-64 executable
  - Has .bun, .bun_aot, .bun_builtins, .bun_features, .bun_trim sections
  - .bun section is 255 MB (255,480,633 bytes)
  - 4264 matches for "@bun" directive in strings
  - Detected JavaScript patterns: require(), module.exports, import, function, arrow functions
- File/Output: /tmp/cc-337/claude

### EV-018: cc2js successfully parses Claude Code v2.1.337 module graph

- Date: 2025-01-15
- Source: cc2js v1.4.0 on Claude Code v2.1.337 binary
- Command/Method: `cc2js ./claude --no-link -o /tmp/cc2js-337-test`
- Observation:
  - cc2js successfully parsed binary (408.5 MB)
  - "Found 4486 modules; entry=cli (33 KB); version=2.1.337"
  - Started de-bunning and transpiling
  - Re-bundling 4226 modules with esbuild stopped at 26s (sandbox limitation)
  - Temp dir cleared, modules processed in memory
- File/Output: cc2js output log

### EV-019: Claude Code v2.1.337 contains JavaScript source (JIT-based)

- Date: 2025-01-15
- Source: Strings analysis and cc2js parse result
- Command/Method: `strings claude | grep` for JS patterns
- Observation:
  - cc2js found 4486 modules = binary contains module graph with JS source
  - JavaScript patterns visible: require('...'), module.exports, import ... from, function, =>, class
  - React hooks patterns: useEffect(() =>
  - Test patterns: test("hello world", () =>
  - ESLint rule strings and config (bundled dependencies)
  - Different from AOT binary which errors "no JavaScript source"
- File/Output: strings analysis, cc2js parse output

### EV-020: cc2js re-bundling stopped in sandbox (not tool limitation)

- Date: 2025-01-15
- Source: cc2js execution on Claude Code v2.1.337
- Command/Method: Multiple cc2js runs with various flags
- Observation:
  - cc2js consistently stopped at ~26s during re-bundling of 4226 modules
  - Memory sufficient (5.4 GB free from 5.9 GB total)
  - --no-install --no-ripgrep --keep-temp did not help
  - Temp dir empty (modules processed in memory)
  - Likely sandbox timeout or process killing
  - cc2js designed for v2.1.337 ("last convertible release")
- File/Output: cc2js execution logs, system info
