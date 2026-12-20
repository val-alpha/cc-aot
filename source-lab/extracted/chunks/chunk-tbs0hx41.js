// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-tbs0hx41.js
// Offset: 208517673
// Region: 208517703 to 208518581

";function gHo(e){let{name:s,config:n,type:i}=e,t=(r="")=>r&&Sh(s,n,r);switch(e.type){case"connected":return{state:i,isSessionTokenRejected:e.discoveryBearerRejected,unlisted:{tools:e.toolsListError?{kind:"server",message:t(e.toolsListError)}:void 0,skills:z4t(e)?{kind:"server",message:""}:void 0}};case"failed":{let r=e.errorCode;return{state:i,failure:{kind:"unreachable",message:t(e.error),code:t(r)===r?r:void 0,detail:t(e.displayDetail),at:VBe(s,n,{detail:"origin"})}}}case"needs-auth":{let[r,d]=[t(e.error),t(e.serverMessage)];return{state:i,failure:{kind:"auth",message:r,detail:d}}}default:return{state:i,heldBy:e.type==="disabled"?e.heldBy:void 0}}}
export{gHo};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{E}from"