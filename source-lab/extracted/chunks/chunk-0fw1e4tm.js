// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-0fw1e4tm.js
// Offset: 204506356
// Region: 204506386 to 204507855

";var l=f(()=>Qt({action:Ap(["proceed","confirm","blocked"]),billing_note:De().nullable().optional(),github_login:De().nullable().optional(),confirm:Qt({title:De().optional(),body:De()}).nullable().optional(),blocked:Qt({message:De(),action_url:De().nullable(),reason:De().optional()}).nullable().optional()}));function n(r,o){return{action:"blocked",blocked:{message:r,action_url:null,reason:o}}}async function Lxn(r){try{let e=await rjr("preflight",{timeout:5000,credentials:r,headers:{[Oze]:j()}});if(!e.ok)switch(e.reason){case"essential-traffic-only":return n("Ultrareview runs in a cloud session and is unavailable when essential-traffic-only mode is active.","zdr");case"data-residency":return n("Ultrareview runs in a cloud session and is unavailable on third-party providers.","data_residency");case"no-auth":return n("Ultrareview requires a Claude.ai account. Run /login to authenticate.","no_oauth_token")}let i=l().safeParse(e.data);if(!i.success)return t(`fetchUltrareviewPreflight schema mismatch: ${i.error.message}`),a("api_ultrareview_preflight","schema_mismatch"),null;return c("api_ultrareview_preflight"),i.data}catch(e){return t(`fetchUltrareviewPreflight failed: ${e}`),a("api_ultrareview_preflight","request_failed"),null}}
export{Lxn};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cn,ie}from"