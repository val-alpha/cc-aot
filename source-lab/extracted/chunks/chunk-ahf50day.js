// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-ahf50day.js
// Offset: 247989854
// Region: 247989884 to 247991777

"),k=await D(e);if(k!==void 0)return t(o("moved_elsewhere",k),{display:"system"}),null;await w?.();let T=j()===s?V(e,y):o("session_changed","Not moved: another conversation has taken this one's place. To move that one, run /teleport again.");if(T!==void 0)return t(T,{display:"system"}),null;let R=X(e),A=N(e),F=["--cloud","--resume",s,...Ex("--permission-mode",b({toolPermissionContext:R,proactivityLevel:e.getProactivityLevel()})),...Ex("--model",ljo()),...Ex("--effort",j3e(Mxe(e))),...B(R)],I=nf().length>0||Ggt(e.sessionHooksRegistry,s).length>0;l=!0,await CSe();let v=await cY(mN(e),"cloud_handoff",{},e.storageV5);if(v)await uY(mN(e),e.storageV5);let S=O(e,s,A);if(S!==void 0)return t(NJ(o(S,`${M[S]}${S==="limits_not_carried"?" To move it, run /teleport again.":""}`),v),{display:"system"}),null;return await Cqe(v,{args:F,env:{...q3(),CLAUDE_CODE_TELEPORT_MOVE:I?"loops_stop":"1"},onShutdownClaimed:()=>{if(c("teleport_move_by_copy"),nl().get(process.stdout)?.isAltScreenActive)t(void 0,{display:"skip"})},preSpawn:()=>{process.stdout.write([`Moving this session to the cloud\u2026
`,I?`Any /loop, scheduled task or /goal in it stops, and doesn't go to the cloud.
`:""].join(""))},failedLine:`${kKs}${v?`
${cUr}`:""}`,refuseAtSpawn:()=>{let E=O(e,s,A);return E===void 0?void 0:NJ(`${M[E]} To continue it here, run \`claude --resume ${s}\`.`,v,{exitsAfterward:!0})}},e.storageV5)}catch(s){return i(s),m("teleport_move_by_copy",l?"restart_failed":"check_failed"),t(`${l?"Couldn't restart Claude Code, so this session":"Couldn't check whether this session can move, so it"} wasn't moved: ${Uk(d(s))}`,{display:"system"}),null}}export{Xe as movesByRestarting,Je as restartToMove};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{w,p}from"