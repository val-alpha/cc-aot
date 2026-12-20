# Deep Research Workflow: Extracted Source

Source code for the **deep research** feature in Claude Code v2.1.337, extracted from
JIT binary.

## Files

| File | Description |
|------|-------------|
| `deep-research-workflow.ts` | Complete workflow implementation with TypeScript types |
| `deep-research-workflow.js` | Raw minified JavaScript from binary |
| `deep-researcher-agent.md` | Agent definition (markdown) |

## Deep Research Architecture

5-phase pipeline:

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
VOTES_PER_CLAIM = 3        // Each claim verified 3 times
REFUTATIONS_REQUIRED = 2   // 2/3 refutes = claim killed
MAX_FETCH = 15             // Max sources to fetch
MAX_VERIFY_CLAIMS = 25     // Max claims to verify
```

## Security Features

This workflow includes security hardening:

- **URL homograph protection**: Regex prevents `evil.com\@trusted.com` attack
- **Terminal escape prevention**: Strip C0/C1 controls, bidi chars, zero-width chars
- **Quote forging prevention**: Strip double-quote lookalike Unicode family
- **Prompt injection framing**: `WEB_NOTE` separates web content from instructions

## Effort Configuration

Deep researcher agent uses:
```yaml
model:
  id: {{OPUS_ID}}
  effort: low
```

Agent uses Opus model with `low` effort level for cost efficiency,
because its task is orchestration (decompose, fetch, verify), not heavy
reasoning.

## References

- Raw extraction: `deep-research-workflow.js` (minified)
- TypeScript version: `deep-research-workflow.ts` (readable, typed)
- Agent definition: `deep-researcher-agent.md`
- Binary offset: ~224982983 (.bun section)
