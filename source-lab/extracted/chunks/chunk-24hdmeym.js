// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-24hdmeym.js
// Offset: 225605098
// Region: 225605128 to 225605860

"):void 0}function k({data:t}){return{data:t,subagentFrameResult:Ea()?t:void 0}}var Y=`this account has uploaded as many files as it is allowed for now, and this file cannot be opened remotely from its path instead (only files of up to 9.5 MiB in the working directories or the scratchpad can). Put a copy made only to show it in the scratchpad, not in the repository. Sending it again as it is will fail until the allowance resets, but keep sending other files with ${Mi}`;async function W(t,o,i){if(!(o==="env_ccr"||o==="env_byoc"?yP():o!=="env_brief_upload"&&Id())||!t.some((a)=>a.upload_error_code==="file_limit_exceeded")||!S("tengu_floating_valley",!1))return t;let{probeFileForRemote:d,REMOTE_READ_MAX_BYTES:c}=await import("