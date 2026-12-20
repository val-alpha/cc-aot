// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-z7gb9s5w.js
// Offset: 213338166
// Region: 213338196 to 213339108

";async function _xc(r,t){let e=r.trim(),a=t.getAppState(),o=nn(a.mainLoopModelForSession??a.mainLoopModel??ZC());if(yG.includes(e))return{type:"text",value:rUr()};let s=mto(o);if(s!==void 0)return{type:"text",value:s};if(e==="current"||e==="status"){let{message:n}=sjo(yL(t),o,a.ultracode);return{type:"text",value:n}}if(!e)return{type:"text",value:`Usage: /effort <${Dxe(o).join("|")}|auto${k6(o)?"|ultracode [on|off]":""}>`};let{message:i,isPlain:p}=await SKs(e,t,"noninteractive");return{type:"text",value:i,...p&&{form:"note_and_more"}}}async function SKs(r,t,e){return LJe(r,{effort:yL(t),ultracode:Vgt(t),route:e},t.setAppState,!t.options.isNonInteractiveSession,t.storageV5)}
export{_xc,SKs};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{_xc,SKs}from"