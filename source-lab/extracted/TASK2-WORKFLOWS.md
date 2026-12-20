# Task 2: Workflow Logic Analysis

## Tujuan

Analyze workflow logic (autopilot, bugfix, dashboard) secara detail dari binary Claude Code v2.1.337.

## Temuan

### 1. Workflow Registry

Located at offset ~188712888:
```javascript
var p4r = ["autopilot", "bugfix", "dashboard", "deep-research", "docs", "investigate"];
function rXs(e) { return p4r.find((o) => o === e); }
```

### 2. Workflow Loading System

From `chunk-apz0aezr.js`:

**Plugin Workflow Loader**:
```javascript
async function P(i, a, d, f, w) {
  let e = ne();
  if (oUe(e, i, w)) return null;
  try {
    let l = await pC(e, i, zP);  // Read workflow file
    if (l === null) return t(`Plugin workflow ${i}: not a regular file or exceeds ${zP} bytes`, {level: "warn"}), null;
    let o = dHe(ZK(i, l));  // Parse workflow
    let s = HP(o, {validateBody: !1});  // Validate meta schema
    if ("error" in s) return t(`Plugin workflow ${i} has invalid meta: ${s.error}`, {level: "warn"}), null;
    let n = `${a}:${s.meta.name}`;
    return {
      source: "plugin",
      plugin: d,
      pluginManifest: f,
      name: n,
      description: s.meta.description,
      whenToUse: s.meta.whenToUse,
      phases: s.meta.phases,
      script: o,
      filePath: i
    };
  } catch (l) {
    return t(`Failed to load workflow from ${i}: ${l}`, {level: "error"}), null;
  }
}
```

**Workflow Structure**:
- `source`: "plugin" | "builtin" | "user"
- `name`: workflow name (prefixed with plugin name)
- `description`: workflow description
- `whenToUse`: when to use this workflow
- `phases`: array of workflow phases
- `script`: workflow script/content
- `filePath`: path to workflow file

### 3. Workflow Directory Loading

```javascript
function Y1o(i) {
  let a = J();
  return a.workflows ??= (async () => {
    let {enabled: d, errors: f} = await s6(await ai(i));
    let w = d.filter((o) => !U4(o)), e = [];
    // Load workflows from plugin default directories
    for (let o of w) {
      if (o.workflowsPath) {
        let r = await h(o.workflowsPath, o.name, o.source, o.manifest, s, o.entriesAnchor);
        if (r.length > 0) t(`Loaded ${r.length} workflows from plugin ${o.name} default directory`);
      }
      if (o.workflowsPaths) {
        // Load from additional workflow paths
      }
    }
    return e;
  })();
}
```

### 4. Trust System

Workflows and skills have a trust system:
- Workflows outside launch folder require trust check
- Feature flag `tengu_swift_sloth` controls workflow loading behavior
- Untrusted folders: workflows are not loaded, warning shown

### 5. Workflow Files Location

Workflows are loaded from:
- Plugin default directories (`workflowsPath`)
- Additional workflow paths (`workflowsPaths`)
- Built-in workflows directory

### 6. Version Information

From `chunk-7pqk0a5f.js`:
```javascript
{
  VERSION: "2.1.337",
  BUILD_TIME: "2026-12-04T04:46:11Z",
  GIT_SHA: "880a43ce831a9c306f0191847d8afc895dd017e8",
  PACKAGE_URL: "@anthropic-ai/claude-code",
  README_URL: "https://code.claude.com/docs/en/overview",
  HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js"
}
```

## Kesimpulan

1. **Workflows adalah pluggable** - di-load dari plugin directories
2. **Setiap workflow punya metadata**: name, description, whenToUse, phases, script
3. **Trust system** melindungi workflow loading dari untrusted folders
4. **Feature flags** (`tengu_*`) mengontrol workflow behavior
5. **Deep research** adalah satu-satunya workflow yang source code-nya berhasil diekstrak lengkap (dari earlier analysis)

## File Output

- `source-lab/extracted/chunks/chunk-apz0aezr.js` - Workflow loading system
- `source-lab/extracted/chunks/chunk-7pqk0a5f.js` - Version/config constants
