# Claude Code Features: Extracted from Binary

Summary of Claude Code v2.1.337 features found in JIT binary.

## Workflows (6 built-in)

```javascript
var workflows = ["autopilot", "bugfix", "dashboard", "deep-research", "docs", "investigate"];
```

| Workflow | Description |
|----------|-------------|
| `autopilot` | Autonomous operation mode |
| `bugfix` | Bug fixing workflow |
| `dashboard` | Dashboard/monitoring view |
| `deep-research` | Multi-source fact-checked research |
| `docs` | Documentation generation |
| `investigate` | Investigation/analysis workflow |

Workflow loading mechanism:
```javascript
function rXs(e) { return workflows.find((o) => o === e); }
function Hjt() { return join(rt(), "workflows"); }
```

## Deep Research Workflow (Detail)

5-phase pipeline with adversarial verification:

```
Scope → Search → Fetch → Verify → Synthesize
```

Constants:
- `VOTES_PER_CLAIM = 3`
- `REFUTATIONS_REQUIRED = 2`
- `MAX_FETCH = 15`
- `MAX_VERIFY_CLAIMS = 25`

See: `deep-research-workflow.ts` for complete source code.

## Managed Agents (16 agents)

Agents from `shared/managed-agents/`:

| Agent | Description |
|-------|-------------|
| `api-reference` | API reference agent |
| `client-patterns` | Client patterns |
| `core` | Core functionality |
| `environments` | Environment management |
| `events` | Event handling |
| `memory` | Memory/system |
| `multiagent` | Multi-agent coordination |
| `onboarding` | Onboarding flow |
| `onboarding-from-quickstart` | Quickstart onboarding |
| `onboarding-from-url` | URL-based onboarding |
| `outcomes` | Outcomes tracking |
| `overview` | Overview/dashboard |
| `scheduled-deployments` | Scheduled tasks |
| `secure` | Security agent |
| `self-hosted-sandboxes` | Self-hosted sandbox |
| `tools` | Tools management |
| `webhooks` | Webhook handling |

## Feature Flags (tengu_*)

**5067 feature flags** found in binary. Examples:

- `tengu_sorrel_avocet` -- Deep research related
- `tengu_swift_sloth` -- Workflow loading control
- `tengu_quiet_bird` -- Bot protection
- `tengu_adaptive_*` -- Adaptive features (axolotl, deer, pinwheel, robin)
- `tengu_abundant_*` -- Various features (clock, heron, karp, owl, etc.)

Feature flags use animal/code name pattern for A/B testing and gradual rollout.

## Model Catalog & Effort System

Model catalog with effort configuration:

| Model | Default Effort | Cost Index (low→max) |
|-------|---------------|----------------------|
| claude-haiku-4-5 | medium | 0.38 / 0.52 / 1 / 2.03 / 4.34 |
| claude-3-5-sonnet | high | 0.47 / 0.74 / 1 / 2.41 / 5.59 |
| claude-opus-4-0 | xhigh | 0.72 / 0.9 / 1 / 1.65 / 1.88 |

Effort levels: `low`, `medium`, `high`, `xhigh`, `max`

## Terminal UI (Ink Framework)

- Ink + Yoga Layout engine
- Custom nodes: `ink-text`, `ink-raw-ansi`, `ink-virtual-text`, `ink-link`
- Terminal detection: alacritty, kitty, wezterm, ghostty, etc.
- Scroll management, style pool, screen reader support

See: `TERMINAL-UI.md` and `ink-renderer.js`.

## Skills System

Skill-related strings found:
- `ccs_catalog_skill` -- Skill catalog
- `ccs_plugin_skill` -- Plugin skills
- `skill-doctor` -- Skill diagnostics
- `nested-skill` -- Nested skills support
- `my-writing-style` -- Custom writing style skill

## Plugin System

Plugin-related features:
- `cloud-plugins` -- Cloud plugin management
- `plugin-agents`, `plugin-commands` -- Plugin extensions
- `plugin-directory-built-in` -- Built-in plugins
- `cowork-plugin` -- Cowork integration
- Plugin dependency resolution

## Security Features

- `sandbox` -- Sandboxing support
- `allowlist` / `denylist` -- Permission lists
- `secure` agent -- Security-focused agent
- `self-hosted-sandboxes` -- Self-hosted isolation
- URL homograph protection in deep research
- Terminal escape sequence sanitization

## Multi-Agent System

- 390 references to multi-agent/sub-agent concepts
- `CLAUDE_CODE_SUBAGENT_EFFORT` -- Sub-agent effort control
- `CLAUDE_CODE_SUBAGENT_MODEL` -- Sub-agent model selection
- Agent toolset: `agent_toolset_20260401`

## Scheduled Deployments

- 236 references to scheduled/cron functionality
- `scheduled-deployments` agent
- Workflow scheduling support

## File References

| File | Description |
|------|-------------|
| `deep-research-workflow.ts` | Deep research workflow source |
| `deep-researcher-agent.md` | Deep researcher agent definition |
| `TERMINAL-UI.md` | Terminal UI architecture |
| `ink-renderer.js` | Yoga layout engine |
| `ink-nodes.js` | Ink node types |
| `ui-components.ts` | UI components + types |
