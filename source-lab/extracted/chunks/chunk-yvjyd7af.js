// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-yvjyd7af.js
// Offset: 207872609
// Region: 207872639 to 207873894

";q();function Ble(){let e=_e(FUe)?.sessionHooks;if(!e)throw ReferenceError("useSessionHooksRegistry cannot be called outside of an <AppStateProvider />");return e}function l7n(e,o,r){let s=o.get(e.id);if(s?.sweptByStop)MSe.of(r.session).closed.add(e.id);if(In(s)&&(Fx(s)||s.sweptByStop))ivt(e.id,o,r.storageV5);if(KH(e.id,o,"user"),a(e,o,r),r.source==="user")MGs(e.id,o,"SIGTERM")}function a(e,o,r){let s=r.killedBy??"user",i=o.all(),n=[];for(let t of Object.values(i)){if(!In(t)||t.id===e.id||!Fx(t))continue;if(OGs(t,e.agentId,i)){n.push(t.agentId);continue}if(Aln(t,e.agentId,i,LCn)){if(r.source==="user"&&cp(t))zno(r.session,t.id,{agentType:t.agentType},r.storageV5);if(t1(t.id,o),s==="user"&&(r.source==="user"||!cp(t)))ivt(t.id,o,r.storageV5);KH(t.id,o,s)}}IGs(e.agentId,n,s,o)}function DRr(e){let o=e.map((s)=>s.id),r=e.map((s)=>LRr("Stopped scheduled task",Ezo(s.prompt)));if(e.some((s)=>s.kind==="loop"))r1t();return Aee(o),(s)=>[...F9l(s,o),...r]}function LRr(e,o){return It(`${e}: ${Gi(Ya(o)??"",60)}`,"notice")}
export{DRr,LRr,Ble,l7n};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{_}from"