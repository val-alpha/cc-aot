// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-2ebnp3bp.js
// Offset: 183762108
// Region: 183762138 to 183763710

");if(e==="HEAD")e="";let i=!1,o=e||t||void 0;if(!o)o=await s()||void 0,i=o!==void 0;let n=e&&t&&e!==t?[e]:[],c,a;if(e&&n.length===0)c=t?"is_default":"no_evidence",a=t?`[bridge] requested branch '${e}' is the default branch \u2014 `+"omitted from outcomes.branches (the runner stays on the clone)":"[bridge] no session-anchored default-branch evidence \u2014 "+`omitting requested branch '${e}' from outcomes.branches; the remote session will work on a generated branch instead. Run 'git remote set-head origin -a' in the repo (or supply defaultBranch via the SDK) to restore branch continuity.`;let g={branchDropped:c,revisionGuessUsed:i,warnMessage:a},l=(y,d,m)=>({report:g,sources:[{type:"git_repository",url:`https://${ipe(y)}/${d}/${m}`,revision:o}],outcomes:[{type:"git_repository",git_info:{type:"github",repo:`${d}/${m}`,branches:n}}]}),p=await ZCi(r);if(p)return l(p.host,p.owner,p.name);return{sources:[],outcomes:[],report:u}}
export{ZCi,HZa};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function kNe(o){let{status:e,data:r}=o;return e>=400&&e<500&&typeof r==="object"&&r!==null&&"error"in r&&typeof r.error==="object"&&r.error!==null&&"reason"in r.error&&r.error.reason==="sessions_v1_retired"}
export{kNe};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{p}from"