// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-2bd9bagz.js
// Offset: 203212263
// Region: 203212293 to 203213446

";function u(e=Ri()){return e&&!r.CLAUDE_CODE_SYNC_PLUGIN_INSTALL&&q7()&&zR()}async function rWs(e,n,s,{isTrusted:o,isPreview:a}={}){try{if(!u(o))return!1;let l=!1,f=void 0;return(await Promise.allSettled((await uva(n,s,a)).map((i)=>SBn(i.modulePath,i.path,i.name,f)))).some((i)=>i.status==="fulfilled"?i.value.scan.hooks.some((m)=>m.startsWith("vcs.")&&yH(m,e)):l)}catch(l){return t(`mods not scanned for ${e}: ${d(l)}`,{level:"warn"}),!1}}async function sWs(e,n){return e.length>0||yrn()||v$n()||(await H8s(n)).length>0}async function aRc(e,n,s){let o=q6s(e);if(e[0]==="ssh"||Wye(yvr,o)!==-1||B8o(zkn(o))||!1||!u())return!1;if(are("--plugin-url",o).length>0)return!0;let a=BK(are("--plugin-dir",o),are("--plugin-dir-no-mcp",o),kCe());if(mK(are("--add-dir",o)),!await sWs(a,n))return!1;Z$(a);try{return await rWs("vcs.isolate",n,s)}finally{Z$([]),CS("tmux router: listed ahead of the root program"),await N9o(oin)}}
export{rWs,sWs,aRc};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{rWs,sWs,aRc}from"