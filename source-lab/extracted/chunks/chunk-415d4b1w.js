// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-415d4b1w.js
// Offset: 240959022
// Region: 240959052 to 240959653

";var t=[Jt,Ym,kc,O$],n=["NoToolHasThisName",g$(Ius)];function pgi(){return["PreToolUse","PermissionRequest"].some((e)=>[...QR(e),...bm()?[]:fe("policySettings")?.hooks?.[e]??[]].some(({matcher:i,hooks:s})=>{let r=(o)=>ont(i,o);if(!t.some(r))return!1;let m=n.every(r);return s.some((o)=>o.type!=="callback"&&(!m||("if"in o)&&o.if!==void 0&&t.includes(Od(ar(o.if).toolName))))}))}
export{pgi};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{W,PI}from"