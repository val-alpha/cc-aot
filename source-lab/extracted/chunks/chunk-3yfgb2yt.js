// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-3yfgb2yt.js
// Offset: 226781135
// Region: 226781165 to 226782489

";import{isDeepStrictEqual as h}from"util";function mpa(){return r.CLAUDE_CODE_CCR_OWN_CONNECTION_POOL||S("tengu_reactive_quilt",!1)}async function j2o(e,n={}){return Sa().sendToCcrMcpServer?.(u,e,n)??u(e,n)}async function u(e,n){if(n.proxy!==void 0||Qm()!=="hosted_worker"||!mpa())return P_t(String(e),n,void 0);let o=TD(void 0).tls;if(h(n.tls,o))return P_t(String(e),n,()=>!0);let s=new Set([o?.ca??[]].flat()),c=[n.tls?.ca??[]].flat().filter((f)=>s.has(f));if(c.length===0)throw Error("MCP request not sent: its list of trusted CA certificates has nothing in common with the one Claude Code uses now, most likely because Claude Code's TLS settings changed after the server connected. Reconnect the server to use the new settings.");return fetch(String(e),{...n,tls:{...o,ca:c}})}function BYs(e,n){let s=S("tengu_violin_pochette",!1)?Rcr("ccr",n,e):void 0;return s?s(e):fetch(e,n)}function $Ql(){try{let e=ASt("ccr");if(e&&x4n("ccr",e))t("[SessionsV2Client] Closed the idle connections to the session service, which may have died silently; the next request opens a new one")}catch(e){i(e)}}
export{mpa,j2o,BYs,$Ql};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{mh}from"