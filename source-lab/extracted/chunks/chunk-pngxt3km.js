// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-pngxt3km.js
// Offset: 203807790
// Region: 203807820 to 203808717

").then((b)=>b.lentMcpServingGroupProvider(o))]);return e===void 0?[s(),...v===void 0?[]:[v],a(),...[]]:[s()]}catch(s){i(L(s))}return[]}function Ze(e,r){let o=e.flatMap((s)=>{try{let a=s(r);return a?[a]:[]}catch(a){return i(L(a)),[]}});return()=>o.forEach((s)=>{try{s()}catch(a){i(L(a))}})}function en(e){let r=e.hasUnservedChange(),o=e.serve();if(!r)return o;let s=o.map((a)=>a.name);return t(`[deviceBridge] connect frame announces ${o.length} tools: ${s.slice(0,12).join(", ")}${s.length>12?", \u2026":""}`),l("tengu_device_bridge_connect_frame",{tool_count:o.length,serves_bash:s.includes(ke),serves_powershell:s.includes(wt),mcp_tool_count:F(s,(a)=>a.includes("__"))}),o}
export{nDo};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{nDo}from"