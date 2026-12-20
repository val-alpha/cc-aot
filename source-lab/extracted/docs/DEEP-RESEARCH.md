# Deep Research Workflow -- Extracted Source

Source code untuk fitur **deep research** di Claude Code v2.1.337, diekstrak dari
binary JIT.

## File

| File | Deskripsi |
|------|-----------|
| `deep-research-workflow.ts` | Workflow implementation lengkap dengan TypeScript types |
| `deep-research-workflow.js` | Raw minified JavaScript dari binary |
| `deep-researcher-agent.md` | Agent definition (markdown) |

## Arsitektur Deep Research

Pipeline 5 phase:

```
Scope → Search → Fetch → Verify → Synthesize
```

### Phase Details

1. **Scope**: Decompose question into 5 search angles (broad, academic, news, contrarian, practitioner)
2. **Search**: 5 parallel WebSearch agents, one per angle
3. **Fetch**: URL-dedup, fetch top 15 sources, extract falsifiable claims
4. **Verify**: 3-vote adversarial verification per claim (need 2/3 refutes to kill)
5. **Synthesize**: Merge semantic dupes, rank by confidence, cite sources

## Constants

```typescript
VOTES_PER_CLAIM = 3        // Setiap claim diverifikasi 3 kali
REFUTATIONS_REQUIRED = 2   // 2/3 refutes = claim killed
MAX_FETCH = 15             // Max sources yang di-fetch
MAX_VERIFY_CLAIMS = 25     // Max claims yang diverifikasi
```

## Security Features

Workflow ini include security hardening:

- **URL homograph protection**: Regex mencegah `evil.com\@trusted.com` attack
- **Terminal escape prevention**: Strip C0/C1 controls, bidi chars, zero-width chars
- **Quote forging prevention**: Strip double-quote lookalike Unicode family
- **Prompt injection framing**: `WEB_NOTE` memisahkan web content dari instructions

## Effort Configuration

Deep researcher agent menggunakan:
```yaml
model:
  id: {{OPUS_ID}}
  effort: low
```

Agent menggunakan Opus model dengan effort level `low` untuk efisiensi biaya,
karena tugasnya adalah orchestration (decompose, fetch, verify), bukan reasoning
yang berat.

## Referensi

- Raw extraction: `deep-research-workflow.js` (minified)
- TypeScript version: `deep-research-workflow.ts` (readable, typed)
- Agent definition: `deep-researcher-agent.md`
- Offset di binary: ~224982983 (.bun section)
