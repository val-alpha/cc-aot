// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-jk836m7x.js
// Offset: 196801256
// Region: 196801286 to 196801855

").artifactToolWithholdingGate()!==null}function C(e){let o=e.flatMap((t)=>t.mcpInfo?.serverName===zr?[t.mcpInfo.toolName]:[]);return!jie()||Cd()||o.includes(hge)&&o.includes($He)}function G0r(e,o=!1){let t=T();if(t===null)return[...e];let n=()=>e.filter((l)=>l.mcpInfo?.serverName!==zr),i=y(t);if(i!==void 0&&(k3e(i)||A()))return n();if(C(e)||!I(t))return[...e];let r=n();return r.length<e.length,r}function b(e,o){if(!Cd()){let t=T();if(t===null||!o.some((n)=>n.mcpInfo?.serverName===zr)||!C(o)||!I(t))return[...e];S(),c("artifact_mcp_swap"),g(),import.meta.require("