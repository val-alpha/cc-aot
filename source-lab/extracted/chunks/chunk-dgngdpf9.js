// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-dgngdpf9.js
// Offset: 193647758
// Region: 193647788 to 193648527

"),t=await ikt(4096),i=t===null?null:qe(t,!1);if(i===null)return Zn("claude edit-skill-overrides: stdin is not a JSON edit");let n=await o(i,ue(),r);if(!n.ok)return Zn(n.error);return await Cu(_({ok:!0,written:n.written,changed:n.changed})+`
`),cD()})),s.command("edit-sandbox-settings",{hidden:!0}).allowExcessArguments(!1).description("Apply one sandbox settings edit read as JSON from stdin (used by the VS Code extension)").requiredOption("--json","Read the edit as JSON from stdin").action(async()=>{if(process.stdin.isTTY)return Zn("claude edit-sandbox-settings reads one JSON edit from stdin; it is run by the VS Code extension, not by hand");let r=await DTe();if(r!==void 0)return Zn(r);let{runSandboxSettingsEdit:e}=await import("