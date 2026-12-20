// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-2am632e4.js
// Offset: 249496470
// Region: 249496500 to 249497141

";import{randomBytes as l}from"crypto";function RTc(o,t){let e=o.mapToolResultToToolResultBlockParam(t.data,`toolu_serve_${l(12).toString("hex")}`);return HDs(e?.content??"",t.data,e?.is_error===!0)}function HDs(o,t,e=!1,r=[]){return tZ({envelope:{v:q_,outcome:"completed",target:Z8n(),is_error:e,content:Var(o),output:t,...r.length>0&&{notes:r}},content:o})}function Z8n(){return{name:Mne(),working_dir:ue()}}
export{RTc,HDs,Z8n};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{ja,nu}from"