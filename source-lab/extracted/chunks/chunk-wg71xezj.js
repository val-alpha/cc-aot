// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-wg71xezj.js
// Offset: 194067172
// Region: 194067202 to 194068026

";function TLo(e,{replacesProcess:n}){return H6()===void 0&&GI()&&!(n&&Fkr())?e.jobId:void 0}async function iHs(e){let n=await b(e);return a("resume_live_background_open",n.reason,{entrypoint:p(e.entrypoint)}),n}async function b({holder:e,entrypoint:n,prompt:o,storageV5:t}){if(!process.stdin.isTTY||!process.stdout.isTTY)return{reason:"not_openable"};let s=TLo(e,{replacesProcess:!0});if(s===void 0)return{reason:"not_openable"};try{await CSe()}catch(r){return{reason:"open_failed",detail:d(r),promptSent:!1}}let u=typeof o==="string"&&o.trim()!=="";if(u){let r=o.trimStart();if(r.startsWith("!")||r.startsWith("/"))return{reason:"prompt_undelivered",detail:`a prompt starting with ${r.startsWith("!")?"!":"/"} would run as a command there`,delivery:"failed"};let[l,{getJobDir:m,readJobState:g}]=await Promise.all([import("