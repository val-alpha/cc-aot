# Metodologi Riset: Reverse Engineering Claude Code

Dokumentasi lengkap metodologi, tools, dan cara kerja yang digunakan dalam riset ini.

## Overview

Riset ini melakukan reverse engineering pada binary Claude Code v2.1.337 (JIT) dan v2.1.339 (AOT) untuk:
1. Memahami arsitektur internal Claude Code
2. Mengekstrak source code yang tersembunyi
3. Memetakan semua fitur, command, dan sistem
4. Membandingkan JIT vs AOT compilation

## Tools yang Digunakan

### Primary Tools

| Tool | Fungsi | Penggunaan |
|------|--------|------------|
| **Bun** | JavaScript runtime & bundler | Compile fixtures, extract sections |
| **cc2js** | Bun binary to Node.js converter | Parse module graph, extract source |
| **objcopy** | ELF section extraction | Extract .bun section dari binary |
| **readelf** | ELF header analysis | Analyze section headers, sizes |
| **strings** | String extraction | Extract readable strings dari binary |
| **Python** | Scripting & analysis | Custom extraction scripts |
| **Exa** | Web search & fetch | Documentasi resmi Claude Code |
| **GitHub CLI** | Repo management | Clone, commit, push |

### Analysis Tools

| Tool | Fungsi |
|------|--------|
| `grep` | Pattern searching di extracted chunks |
| `sed` | Text processing |
| `awk` | Text processing |
| `find` | File finding |
| `du` | Disk usage |
| `file` | File type identification |
| `md5sum` | Checksum comparison |

### Documentation Tools

| Tool | Fungsi |
|------|--------|
| Markdown | Documentation format |
| Git | Version control |

## Metodologi Kerja

### Phase 1: Environment Setup

```
1. Clone repo val-alpha/cc-aot
2. Setup Bun 1.5.0 (upgrade dari 1.4.0)
3. Install cc2js v1.4.0
4. Download Claude Code binaries (v2.1.337, v2.1.339)
```

### Phase 2: Binary Analysis (Task 1-3)

**Task 1: Chunk Extraction**
```
1. Extract .bun section dari binary menggunakan objcopy
2. Parse chunk paths (/$bunfs/root/chunk-XXXXX.js)
3. Extract region data antara chunk paths
4. Filter chunks dengan JavaScript code
5. Hasil: 1211 chunks (16 MB)
```

**Task 2: Workflow Analysis**
```
1. Cari workflow registry di binary
2. Analyze workflow loading system
3. Extract workflow metadata structure
4. Hasil: 6 workflows identified
```

**Task 3: AOT vs JIT Comparison**
```
1. Download v2.1.339 (AOT) dari GitHub releases
2. Compare section sizes, .text sections
3. Compare JavaScript source presence
4. Hasil: AOT 31% lebih kecil, source code hilang
```

### Phase 3: Round-based Search (Rounds 1-100)

**Batch 1 (Rounds 1-10): Surface Scan**
- Counting string references
- Identifying feature areas
- Mapping initial landscape

**Batch 2 (Rounds 11-20): Deep Analysis**
- Function body extraction
- Content distribution analysis
- Error message extraction

**Batch 3 (Rounds 21-40): Deep Research**
- New feature discovery (ultraplan, coordinator, side_question)
- Prompt template extraction
- Tool definition analysis

**Batch 4 (Rounds 41-100): Deep Content Extraction**
- Code structure analysis
- Language feature extraction
- Unique identifier extraction
- 69,280+ unique strings extracted

### Phase 4: Deep Research Verification

```
1. Search official documentation (Exa web search)
2. Compare features: docs vs binary findings
3. Identify gaps
4. Create round check plan
```

### Phase 5: Round Check (Batch 5)

```
1. ROUND101-ULTRACODE: Verified ultracode = ultraplan
2. ROUND102-110: Confirmed all remaining gaps
3. Hidden features & artifacts check
4. Complete feature mapping
```

## Extraction Methodology

### .bun Section Format

Binary Bun compiled executable memiliki section `.bun` yang berisi:
- Module paths (`/$bunfs/root/chunk-XXXXX.js`)
- Binary headers dengan length prefixes
- Source code sebagai plaintext strings
- Metadata dan configuration

### Extraction Algorithm

```python
1. Read .bun section (255 MB)
2. Find all chunk paths using regex
3. For each chunk path:
   a. Find region from path to next path
   b. Extract readable text
   c. Filter for JS keywords (function, const, class, etc.)
   d. Save if sufficient JS code found
4. Result: 1211 chunks with JS code
```

### Function Extraction

```python
1. Find function patterns: function name(args) {
2. Use brace matching to find complete function body
3. Extract function name, args, and body
4. Result: 300 functions, 300 classes extracted
```

## Tools Detail

### Bun

- Version: 1.5.0
- Used for: Compile fixtures, extract sections
- Commands: `bun build --compile`, `bun compile`

### cc2js

- Version: 1.4.0
- Used for: Parse Bun module graph, extract source
- Capability: Can convert JIT binaries, NOT AOT binaries
- Command: `cc2js <binary> --no-link -o <output>`

### objcopy

- Used for: Extract ELF sections
- Command: `objcopy --dump-section .bun=<output> <binary>`

### readelf

- Used for: Analyze ELF headers and sections
- Commands: `readelf -h`, `readelf -S`, `readelf -x`

### Python Scripts

Custom scripts untuk:
- Chunk extraction
- Function/body extraction
- Pattern matching
- Content analysis
- Statistics gathering

## Evidence Collection

Setiap temuan didokumentasikan dengan:
- Offset di binary
- Chunk name
- Code snippet
- Context analysis

## Documentation Structure

```
docs/
├── tasks/           # Task 1-3 documentation
├── rounds/          # ROUND1-10 individual docs
├── ROUNDS-1-100-SUMMARY.md
├── CLAUDE-CODE-FEATURE-MAP.md
├── CLAUDE-CODE-COMPLETE-MAPPING.md
├── DEEP-RESEARCH-VERIFICATION.md
├── SOURCE-GROUPS.md
├── ROUND-CHECK-PLAN.md
├── ROUND-CHECK-BATCH5.md
├── HIDDEN-FEATURES-CHECK.md
└── METODOLOGI.md (this file)
```

## Limitations

1. **Binary format complex**: .bun section using serialized format
2. **Minified code**: Variable names renamed, hard to read
3. **Partial extraction**: Region-based, not perfect format parsing
4. **AOT binary**: Machine code only, no source to extract
5. **Sandbox limitations**: cc2js re-bundling stopped at 26s

## Future Work

1. **Ghidra analysis**: Decompile AOT machine code
2. **Complete cc2js run**: In environment without sandbox limits
3. **Format reversing**: Reverse .bun section binary format
4. **More rounds**: Continue feature discovery
