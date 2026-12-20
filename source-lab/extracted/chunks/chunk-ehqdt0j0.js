// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-ehqdt0j0.js
// Offset: 193645935
// Region: 193645965 to 193647017

"),f=await ikt(2097152),l=f===null?null:qe(f,!1);if(l===null)return Zn("claude edit-permission-rules: stdin is not a JSON edit");if(t(l)){let d=await n(l);if(await Cu(_(d)+`
`),d.ok)c("cli_compose_permission_rule");else a("cli_compose_permission_rule",d.refusal);return is(0)}if(o(l)){let d=await i(l);if(await Cu(d.ok?_(d)+`
`:S(d)),d.ok)c("cli_check_permission_rule");else a("cli_check_permission_rule",d.refusal);return is(0)}let m=await p(l,r);if(!m.ok)return await Cu(S(m)),Zn(m.error);return await Cu(_({ok:!0,warnings:m.warnings,stored:m.stored})+`
`),cD()})),s.command("edit-memory-settings",{hidden:!0}).allowExcessArguments(!1).description("Apply one memory-settings edit read as JSON from stdin (used by the VS Code extension)").requiredOption("--json","Read the edit as JSON from stdin").action(u(async(r)=>{if(process.stdin.isTTY)return Zn("claude edit-memory-settings reads one JSON edit from stdin; it is run by the VS Code extension, not by hand");let e=await DTe();if(e!==void 0)return Zn(e);let{runMemorySettingsEdit:o}=await import("