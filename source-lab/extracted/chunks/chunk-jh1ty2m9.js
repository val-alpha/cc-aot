// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-jh1ty2m9.js
// Offset: 180534329
// Region: 180534359 to 180537681

";function i(){return c(Yke(EMt(),"globalConfig"),Yt("userSettings")?Yke(fe("userSettings")?.env,"userSettings"):{},Yke(fe("flagSettings")?.env,"flagSettings"),Yke(fe("policySettings")?.env,"policySettings"))}function Htt(){return g(Au(),i())}function g(s,n){let r=new Set(Object.keys(n).map((e)=>e.toUpperCase())),t={...s};for(let e of Object.keys(t))if(!(e in n)&&r.has(e.toUpperCase()))delete t[e];return Object.assign(t,n)}function c(...s){let n=new Map;for(let t of s)for(let[e,o]of Object.entries(t))n.set(e.toUpperCase(),{key:e,value:o});let r={};for(let{key:t,value:e}of n.values())r[t]=e;return r}
export{Htt};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function Zse(t,n){return`${t}@${n}`}function jpi(t){return t.replace(/%|[^\x20-\x7e]/gu,(n)=>encodeURIComponent(n))}function rss(t,n){let e=Date.now();return`${t}-${e}@${n}`}
export{Zse,jpi,rss};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var h=["panel"];function Ks({hideWhile:t=h,...e}){return{...e,hideWhile:t}}function YLd(t){return async function(a,r,n){if(lgo(r))return D(t,a,r,n);return P(t,a,r,n)}}function lgo(t){return typeof t==="object"&&t!==null&&Symbol.asyncIterator in t}function f(t,e){let a=e?.alsoHideWhile??[];return a.every((r)=>t.includes(r))?t:[...t,...a.filter((r)=>!t.includes(r))]}async function P(t,e,a,r){let n=e.payload().safeParse(a);if(!n.success)return e.default;let s;try{let{replied:o}=t.request({kind:e.kind,payload:n.data,userInvoked:e.userInvoked,hideWhile:f(e.hideWhile,r),holdsTop:e.holdsTop,yields:e.yields},r);s=await o}catch{return e.default}if("cancelled"in s)return e.default;let i=e.result().safeParse(s.result);return i.success?i.data:e.default}async function D(t,e,a,r){let n=a[Symbol.asyncIterator](),s=await n.next();if(s.done)return e.default;let i=e.payload().safeParse(s.value);if(!i.success)return n.return?.(void 0),e.default;let o=new AbortController,c=()=>o.abort();if(r?.signal)if(r.signal.aborted)o.abort();else r.signal.addEventListener("abort",c,{once:!0});let{replied:m,update:R}=t.request({kind:e.kind,payload:i.data,userInvoked:e.userInvoked,hideWhile:f(e.hideWhile,r),holdsTop:e.holdsTop,yields:e.yields},{signal:o.signal,place:r?.place,askOrder:r?.askOrder,armInputGrace:r?.armInputGrace,succeeds:r?.succeeds,onFirstReveal:r?.onFirstReveal,onClaimed:r?.onClaimed,unwantedReportFields:r?.unwantedReportFields,countedAsk:r?.countedAsk}),d;(async()=>{try{while(!o.signal.aborted){let l=await n.next();if(l.done)return;if(o.signal.aborted)return;let p=e.payload().safeParse(l.value);if(!p.success)continue;R(p.data)}}catch(l){d=l,o.abort()}})().catch(()=>{});let u;try{u=await m}finally{r?.signal?.removeEventListener("abort",c),n.return?.(void 0)}if(d!==void 0)throw d;if("cancelled"in u)return e.default;let y=e.result().safeParse(u.result);return y.success?y.data:e.default}
export{Ks,YLd,lgo};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{N}from"