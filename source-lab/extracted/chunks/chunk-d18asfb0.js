// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-d18asfb0.js
// Offset: 221335021
// Region: 221335051 to 221335542

").then((o)=>o.loadModsForSpawns(e,n)).catch((o)=>(i(L(o)),!1)).finally(()=>{u=void 0})}async function Tu(e,n,u){let o=xi(e);if(o.help){await J6i();return}let E=o.error??(Xh("--settings")===o.settings?void 0:"--settings follows `--` or an option that needs a value. Put it first.");if(E)console.error(`Error: ${E}`),process.exit(1);let f,P;if(o.settings!==void 0){let[{getSettingsParseErrorsForSource:s},{getFlagSettingsFilePinnedContent:R,getFlagSettingsPath:x}]=await Promise.all([import("