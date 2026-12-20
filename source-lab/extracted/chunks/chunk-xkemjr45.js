// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-xkemjr45.js
// Offset: 200731886
// Region: 200731916 to 200732897

";function XDc(r){if(au())return"nested session";if(Lqn()&&mvo())return"a project's settings set environment variables";if(TC()!==!1&&!BS())return"server-managed settings not loaded";let e=Kr();if(!e.includes("userSettings"))return"user settings not read";if(Rm().errors.some((t)=>t.severity!=="warning"||t.path==="env"||t.path===""))return"settings not readable";return[r,...e.map((t)=>fe(t)?.env)].some((t)=>Object.entries(t??{}).some(n))?"turned off in settings":null}function mvo(){return h6n().some(({name:r,value:e})=>r.toUpperCase().startsWith("AWS_")||!iTe(r,e))}function n([r,e]){switch(r.toUpperCase()){case"DISABLE_AUTOUPDATER":case"DISABLE_UPDATES":return xe(e);case"CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC":return e!=="";default:return!1}}
export{XDc,mvo};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Xe,L,d}from"