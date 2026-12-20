// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-j9mjsar2.js
// Offset: 198258052
// Region: 198258082 to 198258660

";var Mza={load:null};function I$d(a){let e=a.call;a.call=async(...n)=>{let r=Date.now(),l=await e.apply(a,n),[c,d]=n;try{let t=Mza.load?.()??null;if(t===null)return m("artifact_mcp_read_file_landing","no_loader"),l;let o=await t(a,c,d,l.data,r);return o===null?l:{...l,data:o}}catch(t){return m("artifact_mcp_read_file_landing","threw"),i(t),l}}}
export{Mza,I$d};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{w,p,me,Yi}from"