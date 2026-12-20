// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-0x0p1dj0.js
// Offset: 249610906
// Region: 249610936 to 249611474

";var e="claudecode/editResult",l="1";function Xji(t,o){return t===nt&&Oe(o)&&o[e]===l}async function Jji(t,o){if(t.isError===!0||o.subagentFrameResult===void 0)return t;try{if(await o.subagentFrameResultHolds?.()===!1)return t}catch(r){return i(r),t}return{...t,_meta:{...t._meta,[e]:o.subagentFrameResult}}}
export{Xji,Jji};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Xji,Jji}from"