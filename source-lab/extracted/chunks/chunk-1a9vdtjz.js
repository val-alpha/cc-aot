// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-1a9vdtjz.js
// Offset: 196187144
// Region: 196187174 to 196188069

";var ano="usage limit",x1r=` (after ${ano})`;function lno(e,t=!1){let n=zx(e,t);if(n===void 0)return;return/^\d/.test(n)?`resets at ${n}`:`resets ${n}`}function o(e){let t=lno(e);return t===void 0?ano:`${ano} ${t}`}function r({resetsAt:e,isHeldForLogin:t}){return t?"login changed \xB7 send a prompt to continue":o(e)}function I3l(e){return`Paused \xB7 ${r(e)}`}function M3l(e){if(e.isHeldForLogin)return"Paused \xB7 login changed \xB7 continue it from the terminal";let t=lno(e.resetsAt,!0)??"resets";return`Paused \xB7 continues after the ${ano} ${t}`}function taa(e){return[["paused",r(e)],["paused",e.isHeldForLogin?"login changed":ano],["paused"]]}
export{ano,x1r,lno,I3l,M3l,taa};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{d,Y}from"