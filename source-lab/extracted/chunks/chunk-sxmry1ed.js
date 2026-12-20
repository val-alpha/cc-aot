// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-sxmry1ed.js
// Offset: 208569749
// Region: 208569779 to 208570284

";function enn(o){return o==="cache_miss"||o==="route_missing"?"policy_unread":"policy_denied"}function Otd(o){try{let e=Al(KTt);return e===null||enn(e)==="policy_unread"&&!o}catch{return!1}}function Itd(o,e){let n=Al(o);if(n!==null)return enn(n);return e()?"uploads_off":h4()}
export{enn,Otd,Itd};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{C$}from"