// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-rcfs6643.js
// Offset: 242874683
// Region: 242874713 to 242875558

";function d(e){return e!==void 0&&n_(e)?{kind:"unresolved",reason:"Its marketplace is a folder whose catalog could not be read, or lists it no more."}:{kind:"copy"}}async function Bji(e,o){let[r,l]=await Promise.all([oL(e,o),Su(o)]),s=l[qn(e).marketplace??""]?.source;if(r===null)return d(s);let{source:t}=r.entry,i=mAt(t,s);if(typeof t!=="string"||!i)return{kind:"copy"};let c=Qw(r.marketplaceInstallLocation)===void 0?"workspace":"system",a=await Nne(e,r.marketplaceInstallLocation,t,l,jI(),o,c);return a.kind==="ok"?{kind:"folder",path:a.entryPath}:{kind:"unresolved",reason:gmn(a,r.marketplaceInstallLocation,t).message}}export{Bji};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{We}from"