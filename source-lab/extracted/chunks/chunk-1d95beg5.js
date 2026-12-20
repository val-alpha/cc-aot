// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-1d95beg5.js
// Offset: 221191265
// Region: 221191295 to 221192169

";var s=/^[a-zA-Z0-9_-]{1,64}$/;function oIr(i,n=Pd){if(!("tools"in i)||i.tools===void 0)return[];if(!Array.isArray(i.tools))return t("[bridge:meta-mcp] meta tools[] is not an array",{level:"warn"}),null;let e=[];for(let o of i.tools){if(o===null||typeof o!=="object"||!("name"in o)||typeof o.name!=="string"||!s.test(o.name))return t("[bridge:meta-mcp] injected tools[] entry is malformed",{level:"warn"}),null;e.push({name:o.name,..."permission_policy"in o&&typeof o.permission_policy==="string"&&{permission_policy:o.permission_policy}})}let{allow:l}=imn({[n]:{type:"http",tools:e}}),r=bo(n,"");return l.map((o)=>o.startsWith(r)?o.slice(r.length):o)}
export{oIr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{w,p}from"