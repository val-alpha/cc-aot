// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-yy3kxtsj.js
// Offset: 225018171
// Region: 225018201 to 225020138

").enqueueReplStatus(e,j,b),i?.noteStatusLine(E);continue}if(he()&&h.length>0)return{data:{content:`No events yet \u2014 ${h.length} background ${O(h.length,"task")} still running: ${h.map((m)=>S2d(m)).join("; ")}. Poll again to keep waiting.`,eventCount:0,remainingWakeCount:0},endReason:"status_work_running"}}let d=j.length===0&&h.length===0;if(d&&s!==void 0&&K>=s)return k("wait_limit_nothing_running");await new Promise((m)=>{let w=Math.min(d?s??1/0:S,q(e,!1,b)?N:1/0),F=w!==1/0?setTimeout(I,Math.min(Math.max(0,w-K),y===void 0?1/0:re)):void 0;function I(){if(F!==void 0)clearTimeout(F);R(),Y(),t.removeEventListener("abort",I),m()}let R=e.subscribe(I),Y=he()&&i!==void 0?i.onOutstandingChange(I):()=>{};if(t.addEventListener("abort",I),t.aborted||U()||z())I()})}}function q(e,t,i,g){if(i!==void 0)return!e.isMidTurnFoldSuspended()&&RY(e.getCommandsByMaxPriority("next"),{isMainThread:!1,currentAgentId:i}).length>0;let _=e.isMidTurnFoldSuspended(),M=t&&!_,L=e.getCommandsByMaxPriority("next").findIndex((s)=>s.drainOnly===!0&&s.waitsOutStop!==!0),D=new Set(L<0?[]:e.getCommandsByMaxPriority("next").slice(L).filter((s)=>s.drainOnly===!0||s.mode==="prompt"));return e.peek((s)=>id(s)&&!(!_&&g?.(s)===!0)&&!(M&&(s.priority==="later"||s.priority!=="now"&&(s.mode==="bash"||Xde(s)&&!Ea())||D.has(s))&&s.mode!=="poll-event"))!==void 0||(_?!$t()&&e.peek(vte)!==void 0:RY(e.getCommandsByMaxPriority("next"),{isMainThread:!0,currentAgentId:void 0}).some((s)=>!D.has(s)&&s.screeningPending!==!0&&s.mode!=="bash"))}function k(e,t=Sst){return{data:{content:t,eventCount:0,remainingWakeCount:0},endReason:e}}function J(e,t,i){l("tengu_poll_call_end",{reason:p(e),waitedMs:t,deliveredEventCount:i})}
export{zWs,KWs,MRc,VWs};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{zWs,KWs,MRc,VWs}from"