// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-b31n4ftb.js
// Offset: 226754539
// Region: 226754569 to 226755372

";function bUt(e){return Array.isArray(e?.names)&&e.names.length>0?{names:e.names,isWholeList:!1}:void 0}function X1l(e,{tools:a,prefixesStillToCome:d,messages:f}){let s=e?.names.filter((o)=>!a.some((n)=>mt(n,o))&&!d.some((n)=>o.startsWith(n)));if(e===void 0||!s?.length)return e;let t=new Set;try{for(let o of f)if(o.type==="assistant"&&Array.isArray(o.message.content)){for(let n of o.message.content)if(wa(n)&&n.type==="tool_use")t.add(n.name)}}catch(o){t.clear(),i(o)}let r=e.names.filter((o)=>!s.includes(o)||t.has(o));return r.length===e.names.length?e:bUt({...e,names:r})}
export{bUt,X1l};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{ie}from"