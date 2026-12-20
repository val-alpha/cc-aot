// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-h6y8saxb.js
// Offset: 193648527
// Region: 193648557 to 193649309

"),o=await ikt(4096),t=o===null?null:qe(o,!1);if(t===null)return Zn("claude edit-sandbox-settings: stdin is not a JSON edit");let i=await e(t);if(!i.ok)return Zn(i.error);return await Cu(_({ok:!0,written:i.written})+`
`),is(0)}),s.command("design-login",{hidden:!0}).allowExcessArguments(!1).description("Run the Claude Design sign-in, or report its state, as JSON lines (used by the VS Code extension)").requiredOption("--json","Write JSON lines to stdout").option("--status","Report whether design-system access is authorized, and exit").action(u(async(r,e)=>{if(process.stdin.isTTY)return Zn("claude design-login --json is run by the VS Code extension, not by hand; use /design-login in a session");let{isSpawnedByClaudeCodeSession:o}=await import("