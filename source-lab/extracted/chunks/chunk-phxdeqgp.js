// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-phxdeqgp.js
// Offset: 204444393
// Region: 204444423 to 204446385

");return a(e,...r)}return e.startOAuthFlow(...r)}async function MTr(e,o,i){let n=await Syt(e);if(n.outcome==="refused"){let s=await CJ(e);return{refusal:{kind:"organization",rejection:{...n.rejection,message:`${n.rejection.message}
${s}`}}}}let r=await hlt({accessToken:e.accessToken,startupGateFollows:i,newLogin:e,untieredLogin:mlt(e),organizationName:e.profile?.organization.name??e.tokenAccount?.organizationName});if(!r.ok&&(!i||pvn(r.evaluation)==="refused")){let s=await CJ(e);return{refusal:{kind:"organization_config",message:`${r.message} ${s}`,reason:pAn(r.evaluation.decision)}}}let a=await Bkt(e,o),l=await _A(o.credentials,n.outcome==="permitted"?n.verified:void 0,void 0,{afterInstall:!0});if(!l.valid){let s=await Ovn(l,a?.storage,o);return{refusal:{kind:"organization",rejection:l,...s?.restored===!1&&{notRestored:xvn(s)}}}}return await jDs(a?.storage,o.credentials),{warning:r.ok?r.warning:lGi(r.message),installed:a}}async function aGi(){let e=(n)=>k(n)??"unreadable",o={},i=v()==="macos"?jlc().map(({path:n})=>n):[];for(let n of qfe(!0)){let r=d(n,"managed-settings.d"),a=await y(r,{withFileTypes:!0}).catch(e);if(typeof a==="string")o[r]=a;else i.push(...a.filter(iPo).map((l)=>d(r,l.name)));i.push(d(n,"managed-settings.json"))}for(let n of i)o[n]=await O(n).catch(async(r)=>`${e(r)} ${await w(n).then(p,e)}`);return o}async function O(e){await using o=await h(e,IB());let i=await o.stat();return!i.isFile()||i.size>Xp?`not a settings file ${p(i)}`:Ve(await o.readFile())}function p({ino:e,size:o,mtimeMs:i,ctimeMs:n}){return _([e,o,i,n])}function lGi(e){return`${e}
The sign-in was saved but could not be checked against your organization yet; Claude Code checks it again when it next starts.`}
export{elt,jDs,OTr,ITr,MTr,aGi,lGi};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{p}from"