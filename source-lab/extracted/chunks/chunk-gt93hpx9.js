// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-gt93hpx9.js
// Offset: 177177886
// Region: 177177916 to 177178453

";var e=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function QDi(n){return wC(n)||typeof n==="string"&&e.test(n)}function Ce(n){if(n==null)return;return/^[A-Za-z0-9_-]{1,128}$/.test(n)&&(QDi(n)||_i(n)===n)?Tr(n):w("nonconforming")}function uRo(n){return Tr(n.map((t)=>Ce(t)).join(","))}
export{QDi,Ce,uRo};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{w,me}from"