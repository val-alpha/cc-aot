// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-wkmhx843.js
// Offset: 218474305
// Region: 218474335 to 218475184

"),a=l(d),i=o(e,t,a);if(i!==void 0||a===void 0)return{refusal:`--session-tunnel ${i??"needs an envelope on standard input"}`};let s=m(d);if(s==="unreadable")return{refusal:'--session-tunnel was handed a "runner" that is not a "pid" and its "proc_start"'};return{tunnel:a,named:s}}function m(e){if(e===void 0)return;try{let t=p().safeParse(ee(e));return t.success?t.data.runner:"unreadable"}catch{return"unreadable"}}function wRc(e){let t=Gw.CLAUDE_CODE_MCP_SERVE_AUTH_TOKEN;if(Gw.unset("CLAUDE_CODE_MCP_SERVE_AUTH_TOKEN"),e!==void 0)return e;return t===void 0?{kind:"stdout-reader"}:{kind:"bearer-minter",authToken:t}}
export{VXi,SRc,EWs,wRc};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{d}from"