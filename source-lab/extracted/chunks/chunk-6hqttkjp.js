// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-6hqttkjp.js
// Offset: 247989327
// Region: 247989357 to 247989854

").otherWorktreeAt(ue());if(g!==void 0)return t(o("worktree",`Not moved: Claude is working in "${lx(bs(g))}", and the cloud session would start from this session's own folder. Ask Claude to come back, then run /teleport again.`),{display:"system"}),null;if(e.abortController.signal.aborted)return t(o("cancelled",P),{display:"system"}),null;await uY(mN(e),e.storageV5);let y=await cn(Fc(),H,"the transcript was not written in time").then(()=>!0,()=>!1),{standDownIfMovedElsewhere:D}=await import("