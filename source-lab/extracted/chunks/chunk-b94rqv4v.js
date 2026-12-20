// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-b94rqv4v.js
// Offset: 197880930
// Region: 197880960 to 197881760

";function oia(e,t,i){return i==="auto_mode_inherit"?`Auto mode's safety check can't cover model "${Mg(e)}" on this provider. Using ${Mg(t)} instead.`:p2(e,t)}function r(e){let t=Mg(e);return t===Mg("")?"(unnamed agent)":t}function s(e,t,i,n){return`${r(e)} agent: ${oia(t,i,n)}`}function d(e,t,i,n){return{type:"notification",notification:{key:`agent-model-restricted-${r(e)}-${Mg(t)}`,text:s(e,t,i,n),priority:"medium",color:"warning",timeoutMs:1e4}}}function uxn(e,t){return(i,n,o)=>{t?.(d(e,i,n,o))}}function Gvt(e,t){return(i,n,o)=>{t?.(wu(s(e,i,n,o),"warning"))}}
export{oia,uxn,Gvt};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Or,oU}from"