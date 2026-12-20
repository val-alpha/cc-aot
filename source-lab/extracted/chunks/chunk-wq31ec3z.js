// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-wq31ec3z.js
// Offset: 223615288
// Region: 223615318 to 223617114

";var u=32;function Coa(n){if(n.publishContext!=="subagent"||n.context.agentId===void 0||n.context.teammateContext!==void 0)return null;let{publishContext:e}=sot({agentId:void 0,isNonInteractiveSession:pe()});return DRe(e)?e:null}function TKs(n,e){let t=de().live.pendingSubagentArms,o=t.get(n)??[],i=o.findIndex((s)=>s.slug===e.slug);if(i===-1)o.push(e);else o[i]={...e,title:e.title??o[i]?.title};t.delete(n),t.set(n,o);let r=0;for(let s of t.values())r+=s.length;while(r>u){let[s,l]=UNt(t);if(l.shift(),l.length===0)t.delete(s);r--,a("artifact_live_subscribe","subagent_arm_evicted")}}function d(n){let e=de().live.pendingSubagentArms,t=e.get(n)??[];return e.delete(n),t}var g=256;function m(n){let e=de().live.finishedSubagentAdopters;e.delete(n),e.add(n);while(e.size>g)wO(e)}function Sxc(n){let{agentId:e,context:t}=n;m(e);let o=d(e);if(o.length===0)return;let{publishContext:i}=sot({agentId:t.agentId,agentType:t.agentContext?.agentType,isNonInteractiveSession:t.options.isNonInteractiveSession});if(i==="subagent"&&t.agentId!==void 0){let s=Fme(t.agentId,t.taskRegistry)===t.agentId||!de().live.finishedSubagentAdopters.has(t.agentId);for(let l of o)if(s)TKs(t.agentId,l);else a("artifact_live_subscribe","subagent_arm_orphaned");return}if(!DRe(i))return;let r={...t,abortController:new AbortController};for(let s of o)Nvt({...s,publishContext:i,getKnownVer:X5a(t.getArtifactReadObservation,s.slug),context:r,adoptedPublish:!0,announceArmlessEnd:!0}).catch(()=>{});c("artifact_live_subscribe",{subagent_publish_adopted:!0,count:o.length,publish_context:p(i)})}
export{Coa,TKs,Sxc};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Ll}from"