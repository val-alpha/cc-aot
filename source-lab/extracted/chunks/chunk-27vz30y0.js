// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-27vz30y0.js
// Offset: 208550516
// Region: 208550546 to 208551846

";function LGs(e,a,s){if(s.get(e)?.status!=="running")return;s.updateTranscript(e,(n)=>({...n,messages:vln(n.messages,a)}))}function FCn(e,a,s,n,o){let i=s.get(e);if(!i||ms(i.status)){t(`Dropping message for teammate task ${e}: task status is "${i?.status}"`);return}let m=$e({content:a,origin:n,...o&&{promptSource:o}});s.update(e,(r)=>({...r,pendingUserMessages:[...r.pendingUserMessages,{text:a,origin:n,...o&&{inputSource:o},shownAs:m.uuid}]})),s.updateTranscript(e,(r)=>({...r,messages:vln(r.messages,m)}))}function aZi(e,a){let s=a.get(e);if(!ly(s)||!s.awaitingPlanApproval)return;a.update(e,(n)=>({...n,awaitingPlanApproval:!1,pendingPlanApproval:void 0})),FCn(e,"The person moved you out of plan mode. Continue your work.",a,{kind:"task-notification"})}function lZi(e,a,s){let n=uqe(Zse(a,s),e);if(n?.status==="running")n.retryWake?.emit()}
export{LGs,FCn,aZi,lZi};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var _Zi=20;export{_Zi};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{FXr,MOa}from"