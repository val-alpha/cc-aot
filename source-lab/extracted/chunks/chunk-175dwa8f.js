// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-175dwa8f.js
// Offset: 186224154
// Region: 186224184 to 186225316

")]);await u();let g=!await p();await Promise.allSettled(o.map(async(l)=>{if(!l.tmuxPaneId||!l.backendType||!ogo(l.backendType))return;let P=await f(l.backendType).killPane(l.tmuxPaneId,g);t(`cleanupSessionTeams: killPane ${l.name} (${l.backendType} ${l.tmuxPaneId}) \u2192 ${P}`)}))}var Z=3;async function yts(e){return Hs("swarm_team_cleanup",async()=>{let r=RFn(e);try{let n=`${r}.deleted-${M()}`,s=await O(r,n).then(()=>n,()=>r);for(let o=1;;o++){if(await W(s,{recursive:!0,force:!0}),await L(s).then(()=>!1,(f)=>k(f)==="ENOENT"))break;if(o===Z)throw t(`[TeammateTool] ${s} still exists after ${o} delete attempts`),Error("team folder still exists after every delete attempt")}t(`[TeammateTool] Cleaned up team directory: ${r}`)}catch(n){throw t(`[TeammateTool] Failed to clean up team directory ${r}: ${d(n)}`),n}},(r)=>dr(r)??"error")}
export{GHa,RFn,a2t,tJo,tC,_ts,KLe,zHa,KHa,van,Tan,nJo,Oci,oJo,rJo,VHa,AMc,qHa,yts};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pe}from"