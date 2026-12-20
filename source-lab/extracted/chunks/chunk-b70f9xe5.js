// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-b70f9xe5.js
// Offset: 177176913
// Region: 177176943 to 177177790

")}async function Dc(e,i){let o=await c().lock(e,i);return Object.assign(o,{[Symbol.asyncDispose]:o})}function ATs(e,i){let o=c().lockSync(e,i);return Object.assign(o,{[Symbol.dispose]:o})}function CTs(e,i){return c().check(e,i)}async function pm(e,i){if(!e)return;try{await e()}catch(o){let n;try{let r=k(o);n=r==="ERELEASED"||r==="ENOTACQUIRED"?`lock was no longer held at release (${r}); the locked section may have run without exclusivity`:`lock directory could not be removed and is left to go stale: ${d(o)}`}catch{n="lock release rejected with a value that cannot be described"}t(`${i}: ${n}`,{level:"warn"})}}
export{Dc,ATs,CTs,pm};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{_i}from"