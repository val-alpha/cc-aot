# Tasks 1-3: Deep Analysis Documentation

Documentation for 3 deep analysis tasks on Claude Code v2.1.337 JIT binary.

## Task Overview

| Task | Title | File | Status |
|------|-------|------|--------|
| 1 | Complete Source Code Extraction | `TASK1-EXTRACTION.md` | Done |
| 2 | Workflow Logic Analysis | `TASK2-WORKFLOWS.md` | Done |
| 3 | AOT Binary Comparison | `TASK3-AOT-COMPARISON.md` | Done |

## Task 1: Complete Source Code Extraction

**Objective**: Extract source code from all chunks in `.bun` section.

**Results**:
- 1211 chunks extracted (16 MB)
- Located in `../chunks/`
- Code is minified JavaScript with executable logic

**Documentation**: `TASK1-EXTRACTION.md`

## Task 2: Workflow Logic Analysis

**Objective**: Analyze workflow logic (autopilot, bugfix, dashboard).

**Results**:
- 6 workflows identified
- Workflow loading system found
- Trust system and feature flags analyzed

**Documentation**: `TASK2-WORKFLOWS.md`

## Task 3: AOT Binary Comparison

**Objective**: Download v2.1.339 (AOT) and compare with v2.1.337 (JIT).

**Results**:
- AOT binary 31% smaller (294 MB vs 428 MB)
- JavaScript source code significantly reduced (@bun: 4264 → 20)
- Validates research finding: AOT is more secure

**Documentation**: `TASK3-AOT-COMPARISON.md`
