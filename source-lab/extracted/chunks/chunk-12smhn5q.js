// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-12smhn5q.js
// Offset: 207136826
// Region: 207136856 to 207137484

";function kvn(o,e=!1){return l(o,[...al()?lme():[],...Bqo()?[mw]:[],...Cd()?(EV()??[]).filter(KXi):[],...e?s():[]])}function s(){return[]}function EDl(o,e){return l(o,[...al()?lme():[],...Bqo()&&!r.CLAUDE_CODE_SIMPLE?[mw]:[]].filter((t)=>t.isEnabled()&&!Xo(e,t)))}function l(o,e){if(e.length===0)return o;let t=new Set(o.map((i)=>i.name)),n=e.filter((i)=>!t.has(i.name));return n.length>0?[...o,...n]:o}
export{kvn,EDl};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{We}from"