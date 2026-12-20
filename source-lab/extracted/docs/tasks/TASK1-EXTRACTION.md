# Task 1: Complete Source Code Extraction

## Objective

Extract complete source code from all chunks in the `.bun` section of Claude Code v2.1.337 JIT binary.

## Methodology

1. Read `.bun` section (255 MB) from binary
2. Find all chunk paths (`/$bunfs/root/chunk-XXXXX.js`)
3. For each chunk, extract region data until the next chunk path
4. Filter regions containing JavaScript code (minimum 3 keywords: function, const, class, etc.)
5. Save results to `source-lab/extracted/chunks/`

## Results

| Metric | Value |
|--------|-------|
| Total chunk paths found | 612,925 occurrences |
| Unique chunks | 4,229 |
| Chunks with JS code | 1,211 |
| Total size extracted | 16 MB |

## Sample Extracted Code

From `chunk-001egst9.js`:
```javascript
").getReplPrimitiveTools().filter((x)=>x.name===wt?v()==="windows":x.name!==ke):[];return{tools:rf([...o.tools().filter((x)=>!w.has(x)),...e.built??[],...h.assembleToolPool(g,s.getMcp().tools,{skipReplFilter:!0,asBuilt:!0,machineMcpTools:e1e(s)}),...F0([...k,...R],g),...e.keptTools],(x)=>x.name),base:y}}function Rd(e,o,s){if(!b(e)||e.deny!==void 0)return;if(!Array
```

From `chunk-x9598rva.js`:
```javascript
");await n(l,c)}})}async function _Ac(l,c){let n;if(await Wvn(l,[(r)=>e(f7n,{children:e(PRr,{errorsToIgnore:c,onComplete:()=>r(),onSettingsReload:(u)=>{n=u}})}),(r)=>
```

## Findings

1. **Code is minified JavaScript** - variable names renamed (l, c, n, r, e, t)
2. **Actual executable logic** - not just metadata, but runnable code
3. **React/Ink components** - visible from JSX-like patterns (`children:e(PRr,...)`)
4. **Tool system** - visible from `getReplPrimitiveTools()`, `assembleToolPool()`, `getMcp().tools()`

## Limitations

1. **Complex binary format** - .bun section uses serialized format with binary headers
2. **Region-based extraction** - extract based on distance between chunk paths, not perfect format parsing
3. **Overlapping regions** - chunk paths appear multiple times, causing some fragmentation
4. **Minified code** - variable names renamed, hard to read without beautification

## File Output

- `source-lab/extracted/chunks/` - 1211 extracted chunk files (16 MB)
