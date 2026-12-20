// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-mzrpsfpa.js
// Offset: 216451036
// Region: 216451066 to 216454249

";class l{read=null;register(e){this.read=e}loaded(){if(this.read===null)THe.loadWriters?.();return this.read}}var Hgi=new l;function z$d(e){Hgi.register(e)}var Ztr={suppressAlwaysAllowRule:!0,personOnly:!0,defaultToNo:!0,localDisplayOnly:!0};function f(){return GOo.has(rs()??"")&&PB()&&aI().status==="ok"}function c(){let e=pd();return!lw()&&POs()&&Ly()==="stdio"&&!BU()&&!oy()&&!xe(r.CLAUDE_CODE_ACTION)&&!xe(e?.CLAUDE_CODE_ACTION)&&!r.CLAUDE_JOB_DIR&&!e?.CLAUDE_JOB_DIR?.trim()&&!j9t()&&!lTe()&&!ve()}function m(e){if(lw())return"any";return f()||c()&&e===void 0&&!a_n()?"to_this_call":void 0}function p(e){return{behavior:"deny",message:e,decisionReason:{type:"safetyCheck",reason:"Creating an artifact needs a person to approve it",classifierApprovable:!1}}}function enr(e,s){let{decider:o,scheduledTrigger:t,replacedTurnStart:n,outsideOpened:i,joinedByPlugin:a}=Rb(e.messages),d=o===null?void 0:e.messages[o.index],u=o===null?n?.bySessionUsersOwnWords===!0:d!==void 0&&la(o.origin)&&Eh(d);if(Bv(e)||s&&X(e).mode==="dontAsk"||t&&!u||i===!0||la(o?.origin)&&!u||n?.byHuman===!0&&!n.byHumanHere||s&&c()&&(a_n()||a!==void 0||o?.origin!==void 0&&!la(o.origin)))return p("The user's organization requires a person to approve each new artifact, and nobody can be asked here: permission prompts are off or bypassed, or a schedule or a message from outside this session started this turn. Nothing was created or published. Tell the user they can ask for it themselves in a session that shows permission prompts, and don't retry in this turn.");return s&&pe()&&!ve()&&rs()!==void 0&&m(e.agentId)===void 0?p("The user's organization requires a person to approve each new artifact, and nobody can be asked here: this kind of session can't show that an answer came from a person. Nothing was created or published. Don't retry. Tell the user they can ask for it themselves in desktop Cowork, a claude.ai chat or an interactive Claude Code session (version 2.1.309 or later)."):void 0}function qas(e){let{toolUseId:s,allowGivenBy:o}=e,t=s===void 0?void 0:e.toolDecisions?.get(s)?.source;if(t!==void 0)return t==="user_temporary"||t==="user_permanent";let n=e.permissionPhase?.pipeline?.result;if(n?.behavior==="allow")return!1;let i=m(e.agentId);if(i!=="to_this_call")return i==="any";let a=o!==void 0&&o.toolUseId===s?o.approver:void 0;return a==="user"||a===void 0&&s!==void 0&&(e.lateAnswerFor===s&&aI().status==="ok"||n?.behavior==="ask"&&n.personOnly===!0)}
export{Ztr,enr,qas,Hgi,z$d};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
async function Vas(e,i,n){if(i===null||e.behavior==="deny")return e;return e.behavior==="ask"?{...e,matchedAskRule:e.matchedAskRule??i}:{behavior:"ask",message:await n(),decisionReason:{type:"rule",rule:i},..."updatedInput"in e&&e.updatedInput!==void 0&&{updatedInput:e.updatedInput}}}
export{Vas};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{gp,uFt}from"