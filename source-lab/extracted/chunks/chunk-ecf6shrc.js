// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-ecf6shrc.js
// Offset: 197697846
// Region: 197697876 to 197698376

";function hWo(a,t){return mCd(a,(e)=>e.replace(/\.jsonl$/,t),(e)=>{if(e.namespace!=="transcript"||e.agentId===void 0)return;let n=["subagents",...e.agentRelPath??[],`agent-${e.agentId}${t}`],r=ft.sidecar(e.projectKey,e.sessionId,n);return n.length<=sqa&&WE(r)===void 0?r:void 0})}
export{hWo};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{t}from"