// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-ktdtd1hp.js
// Offset: 213868531
// Region: 213868561 to 213869815

";var d=14,f=10;async function Qvt(){try{let e=FVn();if(e===void 0)return[];if(lZ()!==null)return[];let{enabled:s}=await e;if(s.length===0)return[];let u=Y_(),l=H$(),c=ye().numStartups,g=Date.now(),r=[];for(let n of s){let{marketplace:o}=qn(n.repository);if(!o||Sy(o))continue;if(Wja(n,u,l)!=="user-install")continue;if(p(n))continue;let i=Uss(n.repository);if(!i)continue;if(Fja(n.repository))continue;let{sessionsSinceLastUse:m,daysSinceLastUse:a}=Bss(i,c,g);if(a>=d&&m>=f)r.push({pluginId:n.repository,name:n.name,daysSinceLastUse:a})}return r.sort((n,o)=>o.daysSinceLastUse-n.daysSinceLastUse),r}catch(e){return t(`plugin-disuse tip: failed to compute disused plugins: ${e}`,{level:"error"}),[]}}function zaa(e){if(lZ()!==null)return null;let s=Uss(e);if(!s)return null;if(Fja(e))return 0;return Bss(s,ye().numStartups,Date.now()).daysSinceLastUse}function p(e){return Boolean(e.themesPath||e.themesPaths?.length||e.outputStylesPath||e.outputStylesPaths?.length||e.monitors?.length||e.workflowsPath||e.workflowsPaths?.length)}
export{Qvt,zaa};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Fe}from"