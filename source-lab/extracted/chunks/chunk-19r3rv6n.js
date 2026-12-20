// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-19r3rv6n.js
// Offset: 208553051
// Region: 208553081 to 208554365

";function J2s(t){t((e)=>e.ultrareviewOverageConfirmed?e:{...e,ultrareviewOverageConfirmed:!0})}function s(t){return(e)=>t((o)=>({...o,pendingMemoryUpdates:[...o.pendingMemoryUpdates,e]}))}function n(t){t((e)=>e.prResolvedThisSession?e:{...e,prResolvedThisSession:!0})}function zZt(t){let e=(o)=>t((r)=>{let i=typeof o==="function"?o(r.toolPermissionContext):o;return r.toolPermissionContext===i?r:{...r,toolPermissionContext:i}});return{setToolPermissionContext:e,setSessionToolPermissionContext:e}}function _Rn(t,e){return{markPrResolvedThisSession:()=>n(e),isUltrareviewOverageConfirmed:()=>t().ultrareviewOverageConfirmed,markUltrareviewOverageConfirmed:()=>J2s(e),getAdvisorSetting:()=>t().advisorModel,getMcp:()=>t().mcp,getProactivityLevel:()=>t().proactivityLevel,getWebBrowser:()=>t().webBrowser,...zZt(e),setWebBrowserSlice:f2a(e),setArtifactReadVersion:J5a(e),getArtifactReadObservation:Tgt(t),artifactRegistries:wna(t,e),setArtifactContractTarget:Q5a(e),getArtifactContractTarget:Z5a(t),enqueuePendingMemoryUpdate:s(e),agentLifecycle:l7l(t,e)}}
export{J2s,zZt,_Rn};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{eR}from"