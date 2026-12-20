# Byva Lab Studio

**Reverse Engineering & Source Code Analysis Lab**

> Research lab untuk reverse engineering binary applications, source code extraction, dan feature analysis.

---

## About

Repo ini adalah **Byva Lab Studio** - sebuah research lab yang fokus pada:
- Reverse engineering binary applications
- Source code extraction dari compiled binaries
- Feature mapping dan analysis
- AOT vs JIT compilation comparison

Saat ini fokus pada **Claude Code** (Anthropic) - menganalisis binary v2.1.337 (JIT) dan v2.1.339 (AOT).

## Current Research: Claude Code

### Target

- **Claude Code v2.1.337** (JIT-based) - 428 MB binary
- **Claude Code v2.1.339** (AOT-based) - 294 MB binary

### Metodologi

1. **Binary Extraction**: Extract .bun section menggunakan objcopy
2. **Chunk Parsing**: Parse 4229 chunks, extract 1211 dengan JS code
3. **Function Extraction**: Extract 300 functions, 300 classes
4. **Feature Mapping**: Map 22 feature categories
5. **Round-based Search**: 100+ rounds of deep analysis
6. **Documentation**: Complete feature, command, and system mapping

### Tools Used

| Tool | Purpose |
|------|---------|
| Bun 1.5.0 | Runtime & compilation |
| cc2js 1.4.0 | Bun binary to Node.js converter |
| objcopy | ELF section extraction |
| readelf | ELF header analysis |
| Python | Custom analysis scripts |
| Exa | Web search & documentation |

### Results

| Metric | Value |
|--------|-------|
| Rounds completed | 100+ |
| Chunks extracted | 1211 (16 MB) |
| Unique strings | 69,280+ |
| Unique identifiers | 87,189 |
| Feature categories | 22 |
| Slash commands | 1251 |
| CLI flags | 1848 |
| Environment variables | 1025 |
| Feature flags | 5067 |

## Repository Structure

```
cc-aot/
├── README.md                  # This file
├── docs/
│   ├── METODOLOGI.md          # Methodology documentation
│   ├── research-plan.md       # Research plan
│   ├── evidence-register.md   # Evidence register
│   ├── verification-log.md    # Verification log
│   └── final-report.md        # Final report
└── source-lab/
    └── extracted/
        ├── README.md          # Extracted files index
        ├── docs/              # All documentation
        │   ├── tasks/         # Task 1-3 docs
        │   ├── rounds/        # ROUND1-10 docs
        │   ├── ROUNDS-1-100-SUMMARY.md
        │   ├── CLAUDE-CODE-FEATURE-MAP.md
        │   ├── CLAUDE-CODE-COMPLETE-MAPPING.md
        │   ├── DEEP-RESEARCH-VERIFICATION.md
        │   ├── SOURCE-GROUPS.md
        │   ├── ROUND-CHECK-PLAN.md
        │   ├── ROUND-CHECK-BATCH5.md
        │   ├── HIDDEN-FEATURES-CHECK.md
        │   └── ... (all .md files)
        ├── source/            # TypeScript source files
        ├── raw/               # Raw extracted JavaScript
        └── chunks/            # 1211 extracted chunks (16 MB)
```

## Key Documentation

| File | Deskripsi |
|------|-----------|
| `docs/METODOLOGI.md` | Complete methodology and tools used |
| `source-lab/extracted/docs/ROUNDS-1-100-SUMMARY.md` | Summary of 100 rounds |
| `source-lab/extracted/docs/CLAUDE-CODE-FEATURE-MAP.md` | Feature mapping (22 categories) |
| `source-lab/extracted/docs/CLAUDE-CODE-COMPLETE-MAPPING.md` | Complete mapping (features, commands, systems) |
| `source-lab/extracted/docs/DEEP-RESEARCH-VERIFICATION.md` | Verification vs official docs |
| `source-lab/extracted/docs/SOURCE-GROUPS.md` | Source code organization |
| `source-lab/extracted/docs/ROUND-CHECK-PLAN.md` | Round check plan |

## Findings Summary

### Claude Code Architecture

- **Runtime**: Bun (JavaScriptCore)
- **UI Framework**: Ink (React for CLI) + Yoga Layout
- **Compilation**: JIT (v2.1.337) or AOT (v2.1.339+)
- **Protocol**: MCP (Model Context Protocol)

### Key Discoveries

1. **ultracode = ultraplan**: Verified - automatic workflow orchestration feature
2. **1251 slash commands**: Complete command list extracted
3. **1848 CLI flags**: Full flag inventory
4. **1025 environment variables**: Complete env var inventory
5. **5067 feature flags**: tengu_* flags for A/B testing
6. **AOT is more secure**: Source code not recoverable from AOT binaries

### AOT vs JIT Comparison

| Aspect | JIT (v2.1.337) | AOT (v2.1.339) |
|--------|---------------|----------------|
| Size | 428 MB | 294 MB (-31%) |
| Source code | Plaintext in .bun | Not present |
| cc2js compatible | Yes | No |
| Security | Source recoverable | Source protected |

## License

This is a research project for educational and analytical purposes.
Binary files belong to their respective owners (Anthropic for Claude Code).

## Contact

**Byva Lab Studio**
GitHub: https://github.com/val-alpha

---

*Last updated: 2025*
