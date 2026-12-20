// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-jgdhxsrr.js
// Offset: 199260126
// Region: 199260156 to 199260686

"),h=new Map,y=new Map,A=new Map;for(let{pluginId:ce,source:Y}of o)await g(ce,Y,A,e.storageV5).catch((Se)=>{let Me=mp(Se instanceof MQe?Ll(Se):d(Se));t(`${et(ce)}: fetching it afresh failed: ${Me}`,{level:"warn"}),h.set(ce,Me)});await so();let D=new Set,E=(ce)=>(i(ce),null),R=async()=>{let ce=await ai(e.storageV5,e.credentials).catch(E);return o.flatMap((Y)=>Il(Y.pluginId,ce?.errors??[]))};if(Ds()||hjo()||(await R()).length===0)return{failures:h,settingsUnread:D,outsideRange:y};let{installPluginsForHeadless:H}=await import("