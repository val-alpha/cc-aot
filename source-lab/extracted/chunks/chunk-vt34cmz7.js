// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-vt34cmz7.js
// Offset: 231287382
// Region: 231287412 to 231288578

";var IRr="https://claude.ai/settings/data-privacy-controls";function MRr(){let e=Bzt();return e===void 0?void 0:dg(e)}async function Jpc({credentials:e,storageV5:o}){if(!ig()||!xgn()||await _Go(e))return!1;let[r,n]=await Promise.all([jJ(e),cme(e)]);if(!r.success)return!1;return Nno(r.data,o,e),r.data.grove_enabled===null&&n.success&&!n.data.notice_is_grace_period}async function vAc(e,o){if(!await Jpc(e))return;l("tengu_grove_print_viewed",{dismissable:!1});let r=SVe()==="consentService",n=(t)=>r?`
[ACTION REQUIRED] We've updated our Consumer Terms and Privacy Policy. You must run \`claude\` to review the updated terms.

`:`
[ACTION REQUIRED] We've updated our Consumer Terms and Privacy Policy. You'll need to accept them at ${IRr}${t===void 0?"":` as ${t}`} to continue.

`;hE(n(MRr())),await o({message:n(void 0).trim(),reason:r?"consumer_terms_review_in_terminal":"consumer_terms_accept_on_web"}),await br(1)}
export{IRr,MRr,Jpc,vAc};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{IRr,MRr,Jpc,vAc}from"