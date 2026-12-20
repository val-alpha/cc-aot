// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-hra2d77d.js
// Offset: 215622137
// Region: 215622167 to 215623911

"),h=await c(e,g,f);return"unanchored"in h?{unavailable:h.unanchored}:_Ei("win32_handle",e,h.root,h.held,f.realRoot,h.ops,[],(void 0)?.reachesWindows?.()===!0?void 0:void 0)}case"linux":case"wsl":{let P=await e.fs.open(f.realRoot,G);try{if(!await $e(e,P,f.realRoot))return await P.close(),{unavailable:"unstable_identity"};if(await Hn(e,P)){let g=(void 0)?.createsInHeldDirectory===!0||!1;return An(e,P,f,g)}return await P.close(),{unavailable:"no_procfs"}}catch(g){throw await P.close().catch(()=>{}),g}}case"macos":{let P=e.darwinAt??Dbc();if(P===null)return{unavailable:"no_ffi"};if(!await Lbc(e))return{unavailable:"nofollow_any_unenforced"};let g=await e.fs.open(f.realRoot,G);try{if(await Lar(e,f)!==f.realRoot)throw pn();if(!await $e(e,g,f.realRoot))return await g.close(),{unavailable:"unstable_identity"};return Yn(e,P,g,f,(void 0)?.createsInHeldDirectory===!0?await Un(e,P):null,!1,null)}catch(c){throw await g.close().catch(()=>{}),c}}case"unknown":return{unavailable:"unsupported_platform"}}}function IDc(e){return e.kind==="unavailable"?e.reason:null}async function MDc(e,{host:a=Dar(),now:l=()=>performance.now()}={}){let d=l();return{...await Gn(a,e).catch((n)=>({kind:"threw"})),elapsedMs:Math.round(l()-d)}}async function Gn(e,a){let l=await nms(e,{gitRoot:a,realRoot:await e.fs.realpath(a)});if("unavailable"in l)return{kind:"unavailable",reason:l.unavailable};return await l.close().catch(()=>{}),{kind:"available"}}
export{_8a,Mbc,PDc,_Ei,bKd,Dbc,Lbc,Hbc,ODc,nms,IDc,MDc};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{_8a,Mbc,PDc,_Ei,bKd,Dbc,Lbc,Hbc,ODc,nms,IDc,MDc}from"