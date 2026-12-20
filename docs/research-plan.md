# Research Plan: Bun AOT Compilation Analysis

## Background

Bun offers AOT compilation feature to improve startup performance.
This research aims to understand the internal mechanism of AOT, compare output
with `--no-aot` mode, and evaluate the capability of reverse engineering tools
to analyze compiled artifacts.

## Research Phases

### Phase 1: Primary Source Review

- Official Bun documentation on AOT compilation
- WebKit source code (JavaScriptCore) related to AOT
- Claude Code documentation and source related to implementation

### Phase 2: Synthetic AOT Lab

- Create simple JavaScript fixture
- Compile with `bun build --compile` (AOT)
- Compile with `bun build --compile --no-aot`
- Compare artifact size, structure, and performance

### Phase 3: Target Artifact Inventory

- Identify generated artifacts
- Read-only binary structure analysis
- Record Evidence ID for each finding

### Phase 4: Reverse Engineering Tool Evaluation

Tools evaluated:

| Tool | Description |
|------|-------------|
| cc2js | JavaScript decompiler from binary |
| bun-aot-decompiler | Specialized Bun AOT decompiler |
| unbun | Bun bundle unpacker |
| REA (Reverse Engineer Anything) | Reverse engineering framework |
| Ghidra | Native binary analysis platform |

Evaluation was performed on small fixtures from Phase 2.

### Phase 5: Deep Analysis (Optional)

Only performed if Phases 1 through 4 succeed.

### Phase 6: Final Report

Final report contains:

- Observations (facts from evidence)
- Inferences (conclusions from observations)
- Unknowns (things not yet known)
- Failures (what did not work)
- Recommendations

## Constraints and Rules

- Separate observations, inferences, and unknowns
- Static analysis is not runtime observation
- Credentials only from secrets
- Do not publish proprietary source or exposure
- REA, Ghidra, and Exa: load reverse-engineer-anything skill before binary analysis
- Bun compile: open_binary then inspect_artifact
- Native/AOT: use available native workflow or Ghidra
- Exa: use connector_exa_a64c.web_search_exa and web_fetch_exa for primary sources
- Do not use paid Exa Agent without approval
