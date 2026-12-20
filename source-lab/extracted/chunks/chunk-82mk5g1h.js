// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-82mk5g1h.js
// Offset: 202288986
// Region: 202289016 to 202289480

"),F=await cn(w(),1500,"chrome extension scan timed out before offer").catch(()=>!0),G=Boolean(ye().chromeExtension?.pairedDeviceId);if(!F&&!G)return t("[Claude in Chrome] Skipping offer: extension not present locally (stale cache)"),null;await cn(Dr().catch(()=>{}),1500,"GrowthBook init timed out before chrome offer").catch(()=>{});let j=S("tengu_chrome_auto_enable",!1),Y=ye().claudeInChromeDefaultEnabled!==void 0,{isChromeServerPolicyDenied:Z}=await import("