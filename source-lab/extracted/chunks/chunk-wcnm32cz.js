// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-wcnm32cz.js
// Offset: 200543617
// Region: 200543647 to 200544427

";import{rm as p}from"fs/promises";import{join as i}from"path";var a=".pending-wakeup",m=1024,u=f(()=>Le({toolUseId:n().min(1).max(256),scheduledFor:T().int().positive(),chainStartedAt:T().int().nonnegative()}));async function pJt(e,r){let o=i(e,a);try{if(r===void 0){if(await p(o,{force:!0}).then(()=>!0,(s)=>($p(s),!1)))return}await AUt(o,r===void 0?"":_(r))}catch(t){if(!Y(t))$p(t)}}async function hqi(e){let r=await fu(i(e,a),m);if(!r)return null;try{let o=u().safeParse(ee(r));return o.success?o.data:null}catch{return null}}
export{pJt,hqi};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{h2,PDt,Lfr,S,WDt,Ye,ye,V3,cd}from"