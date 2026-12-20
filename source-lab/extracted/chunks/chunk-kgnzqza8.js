// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-kgnzqza8.js
// Offset: 240622355
// Region: 240622385 to 240623062

";function DAc(t,o,s){let e=j7n(s);if(e.size===0)return;t.dropRewound(GHe,e),O1(o.removeByFilter((n)=>{let r=n.pollEvent?.replToolUseId;return r!==void 0&&e.has(r)},{reason:"rewound"}),"a rewind removed the REPL call this event comes from")}function j7n(t){let o=new Set;for(let s of t){if(s.type!=="assistant"||!Array.isArray(s.message.content))continue;for(let e of s.message.content)if(Oe(e)&&e.type==="tool_use"&&typeof e.id==="string")o.add(e.id)}return o}
export{DAc,j7n};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import"