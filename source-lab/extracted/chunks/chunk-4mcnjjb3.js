// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-4mcnjjb3.js
// Offset: 198873643
// Region: 198873673 to 198875547

").then((y)=>y.showClaudeApiOfferLine(d,()=>P()&&!n)).catch(i)]);if(u==="error")m("skill_claude_api_retiring_models","scan_failed");else if(u?.cancelled)a("skill_claude_api_retiring_models","scan_cancelled",{duration_ms:u.scanMs});else if(u?.timedOut)a("skill_claude_api_retiring_models","scan_timed_out",{duration_ms:u.scanMs});else if(u!==null)c("skill_claude_api_retiring_models",{duration_ms:u.scanMs});if(u!==null&&u!=="error"&&u.families.length>0)l("tengu_claude_api_retiring_models_detected",{families:_d(u.families)});let f=V(C.SKILL_FILES),A=M(s,f),Z=A.kind==="match"?"quickstart":A.kind==="unknown"?"quickstart_unknown":T(s);if(Ww(R)===!0&&MZt())await pM(d.session.host,d.credentials).then(()=>af(d.credentials)).catch(()=>t("claude-api: could not read the stored login again, using the one in memory"));let D=fe("policySettings"),U=D?.forceLoginOrgUUID!==void 0||D?.forceLoginMethod!==void 0||L2e(),J=P()&&!n||ZUt()===RJe&&(Yv().accountUuid===void 0||sx()),F=h&&!U&&(J||yA(R)||R$())?vn(R,!1,{ownAnswerOnly:!0}):void 0,x=F?.value===!0&&(Lf(F.source)||R$()),ee=h&&!U;return l("tengu_claude_api_skill_loaded",{detected_lang:p(b??"none"),subcommand:p(_qe(s)),has_args:s.trim().length>0,onboard_source:p(Z),quickstart:OCl(A.kind==="match"?A.quickstart.name:void 0,f.map((y)=>y.name)),retiring_models_scan:p(u===null?"off":u==="error"?"error":u.cancelled?"cancelled":u.timedOut?"timed_out":u.families.length>0?"found":"none"),enabled:x}),[{type:"text",text:le(b,s,C,h,g,ee,x)}]},async getArgumentCompletions(s,d){if(s.length>0)return[];let k=d.toLowerCase();return Q.filter((g)=>g.startsWith(k)).map((g)=>({value:g,displayValue:g}))}}}
export{i2s,_qe,rxc,Thc};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{d,yn}from"