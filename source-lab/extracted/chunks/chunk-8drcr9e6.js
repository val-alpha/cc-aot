// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-8drcr9e6.js
// Offset: 210820609
// Region: 210820639 to 210821257

";async function yKo(e,r,t){if(!e)return!1;let n=Jtn(e);if(n<=Vro()*Ied)return!1;if(Jtn(typeof e==="string"?e:e.filter(b3s))>Vro()*Med)return!0;try{return((t===void 0?null:await _In(typeof e==="string"?[{role:"user",content:e}]:[{role:"user",content:e}],[],t,{credentials:r}))??n)>Vro()}catch(o){return i(o),n>Vro()}}async function Xtn(e,r,t){if(!await yKo(e,r,t))return e;return await X2r(e)}
export{yKo,Xtn};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{ILs}from"