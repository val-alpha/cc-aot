// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-a10xn2hn.js
// Offset: 192396681
// Region: 192396711 to 192397066

");if(h(e))return t("[artifactOpeningPrefetch] skipped: hooked"),[];let y=o.flatMap((_e)=>_e.type==="attachment"&&_e.attachment.type==="artifact_opening_prefetch"?[_e.attachment]:[]),E=y.find((_e)=>_e.kind===void 0),R=y.some((_e)=>_e.kind==="design_system");if(E!==void 0&&(R||E.slug===void 0))return[];let{artifactOpeningPrefetchContent:U}=await import("