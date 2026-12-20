// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-j6wsvnvn.js
// Offset: 197496541
// Region: 197496571 to 197497699

";var s=5000,m=3600000,n={held:null};async function l9(){try{if(zv()!=="prosumer_oauth"||Ee()!=="firstParty"||pt()||ane()!==null)return;let t=UMt();if(t===null)return;let e=Date.now(),r=n.held;if(r===null||r.principal!==t||e-r.at>=m)r={principal:t,at:e,done:d(t)},n.held=r;await r.done}catch(t){i(t)}}async function d(t){try{let e=await tn.get(poe,{timeout:s,signal:AbortSignal.timeout(s),isBackground:!0});if(!e.ok){a("feedback_access_check",e.reason);return}let r=e.status===200&&yze(e.response.headers)?HEo().safeParse(e.data):void 0;if(!r?.success){a("feedback_access_check","unknown_answer",{http_status:e.status});return}let o=r.data.restrictions.allow_product_feedback?.allowed===!1;if(o&&!r.data.compliance_taints.includes("hipaa"))P0r(t);c("feedback_access_check",{enabled:!o})}catch(e){a("feedback_access_check",!lc(e)?"error":e.code==="ECONNABORTED"||e.code==="ERR_CANCELED"?"timeout":"network")}}
export{l9};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{ffs}from"