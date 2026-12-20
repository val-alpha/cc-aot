// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-vf56bkyn.js
// Offset: 215461157
// Region: 215461187 to 215462047

"),Z=600000,Q=3600000,te=32768,o8s=new G(()=>({oneAtATime:fb(),triedAt:new Map}));async function r8s(e,n){let r=f_(e),p=r===ts?await Z4t(n):r===_f&&o0()?rTi(n):void 0;return p!==void 0&&hga(p)}function hga({marketplaceName:e,marketplaceKind:n}){return e===So&&n==="other_catalog"}async function hnd(e){let n=rTi(e)?.directoryManifestName??Be(q(e),"~");if(R===null||!EJ(n))return;let r=I(Cie(),Y("sha256").update(n).digest("hex").slice(0,20)),{oneAtATime:p}=Ao(o8s);return p.run(r,async()=>{let i=I(r,"listing.json"),o=u({askedAt:T(),copyChangedAt:T(),times:R.ListedTimesSchema().optional()}).safeParse(qe(await fu(i,te),!1)).data,k=Date.now()-(o?.askedAt??0),{mtimeMs:f}=await X(e).catch(()=>({mtimeMs:0}));if(k>=0&&k<Q&&f===o?.copyChangedAt)return o?.times;if(R.pluginDirectoryUnavailableCause()!==null){let{awaitPluginDirectoryPolicyVerdict:s}=await import("