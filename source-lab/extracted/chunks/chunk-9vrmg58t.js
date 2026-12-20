// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-9vrmg58t.js
// Offset: 237272541
// Region: 237272571 to 237272830

")]),S=w.getJobDir(a),b=qY()?await w.readJobState(S,r).catch(()=>null):null,A=await h(a,b??void 0,void 0,r);if(A.confirmed)await Ru(a,r);return A}async function Ru(a,r){let[h,{persistPendingLoopWakeup:w},{recordStopOnSettledJob:S}]=await Promise.all([import("