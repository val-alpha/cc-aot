// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-p73n7bp3.js
// Offset: 193647017
// Region: 193647047 to 193647758

"),t=await ikt(4096),i=t===null?null:qe(t,!1);if(i===null)return Zn("claude edit-memory-settings: stdin is not a JSON edit");let n=await o(i,r);if(!n.ok)return Zn(n.error);return await Cu(_({ok:!0,written:n.written})+`
`),is(0)})),s.command("edit-skill-overrides",{hidden:!0}).allowExcessArguments(!1).description("Apply one skill state edit read as JSON from stdin (used by the VS Code extension)").requiredOption("--json","Read the edit as JSON from stdin").action(u(async(r)=>{if(process.stdin.isTTY)return Zn("claude edit-skill-overrides reads one JSON edit from stdin; it is run by the VS Code extension, not by hand");let e=await DTe();if(e!==void 0)return Zn(e);let{runSkillOverrideEdit:o}=await import("