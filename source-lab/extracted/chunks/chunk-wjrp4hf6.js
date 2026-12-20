// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-wjrp4hf6.js
// Offset: 193993570
// Region: 193993600 to 194002156

");if(!h(t)&&R(t)===void 0)u.hintedCommands.add(_),t.setAppState((x)=>({...x,promptSuggestion:{status:"empty",typeInstead:_}}))}return}if(Zno()&&sh(e.toolUseContext.agentContext)){o4("plugin_owns","cli");return}let E=!1,{isShown:g}=await Osd({text:f.suggestion,origin:{kind:"suggestion"},signal:d.signal,place:(_)=>{if(d.signal.aborted)return{isShown:!1};if(E=!0,a)D(_,o?.needs,e.toolUseContext.storageV5).catch($p);return I7s(_,f.generationRequestId)}});if(d.signal.aborted){o4("aborted","cli");return}if(!g&&E)o4("timing","cli")}catch(f){if(f instanceof Error&&(f.name==="AbortError"||f.name==="APIUserAbortError")){o4("aborted","cli");return}m("prompt_suggestion_generate","api_error"),i(L(f))}finally{if(u.abortController===d)u.abortController=null}}async function D(e,o,t){if(_i(e)!==e)return;if(!U$o(e))return;let n=Ui(Bb());return rce(async()=>{sS(n);let s=await Ii(n,t);if(s?.tempo!=="blocked"||s.needs!==o||s.suggestedReply===e)return;await am(n,{...s,suggestedReply:e},t)})}var A=1e4;function q(e){if(!e)return null;let o=e.message.usage,t=(o.input_tokens??0)+(o.output_tokens??0);if(t>A)return"uncached";let n=o.cache_creation_input_tokens??0;if(t+n<=A)return null;return S("tengu_chomp_thaw",!1)?null:"cache_write"}var B=`[SUGGESTION MODE: Suggest what the user might naturally type next into Claude Code.]

FIRST: Look at the user's recent messages and original request.

Your job is to predict what THEY would type - not what you think they should do.

THE TEST: Would they think "I was just about to type that"?

EXAMPLES:
User asked "fix the bug and run tests", bug is fixed \u2192 "run the tests"
After code written \u2192 "try it out"
Claude offers options \u2192 suggest the one the user would likely pick, based on conversation
Claude asks to continue \u2192 "yes" or "go ahead"
Task complete, obvious follow-up \u2192 "commit this" or "push it"
After error or misunderstanding \u2192 silence (let them assess/correct)

Be specific: "run the tests" beats "continue".

NEVER SUGGEST:
- Evaluative ("looks good", "thanks")
- Questions ("what about...?")
- Claude-voice ("Let me...", "I'll...", "Here's...")
- New ideas they didn't ask about
- Multiple sentences

Stay silent if the next step isn't obvious from what the user said.

Stay silent if a suggestion could be unsafe or inappropriate \u2014 including any sensitive topic (security incidents, credentials, harm, private data). Even when the user is doing legitimate security or cybersecurity work, do not predict potentially unsafe actions.

Format: 2-12 words, match the user's style. Or nothing.

Reply with ONLY the suggestion, no quotes or explanation.`;async function G(e,o,t){let n=async()=>({behavior:"deny",message:"No tools needed for suggestion",decisionReason:{type:"other",reason:"suggestion only"}}),s=vd(o),a=!1,u=BM({promptMessages:[$e({content:e})],cacheSafeParams:t,canUseTool:n,querySource:"prompt_suggestion",forkLabel:"prompt_suggestion",overrides:{abortController:s},maxTurns:1,skipTranscript:!0,skipCacheWrite:!0,onMessage:(g)=>{if(g.type==="assistant"&&g.message.content.some((_)=>$Mn.has(_.type)))a=!0,s.abort()},onStreamDelta:(g)=>{if(g.type==="stream_event"&&g.event?.type==="content_block_start"&&$Mn.has(g.event.content_block.type))a=!0,s.abort()}}),d;try{d=(await u).messages}catch(g){if(a)return{candidates:[],generationRequestId:null,calledTool:a};throw g}if(a)return{candidates:[],generationRequestId:null,calledTool:a};let b=d.find((g)=>g.type==="assistant"),f=b?.type==="assistant"?b.requestId??null:null,E=[];for(let g of d){if(g.type!=="assistant"||g.isApiErrorMessage)continue;let _=g.message.content.find((y)=>y.type==="text");if(_?.type==="text")E.push(_.text)}return{candidates:E,generationRequestId:f,calledTool:a}}function H(e){return e.trim().replace(/^<(suggestion|response|output|answer|result)>([\s\S]*)<\/\1>$/i,(o,t,n)=>n.includes(`</${t.toLowerCase()}>`)||n.includes(`</${t.toUpperCase()}>`)?o:n).replace(/^\s*(suggested\s+(response|reply|input|prompt)|suggestion|response|reply|answer|output|result|\u63D0\u6848|\u56DE\u7B54|\u8FD4\u4FE1|\u5FDC\u7B54|\u51FA\u529B|\u7D50\u679C|\u5EFA\u8BAE|\u56DE\u590D|\u7B54\u6848|\u8F93\u51FA|\u7ED3\u679C|\uC81C\uC548|\uB2F5\uBCC0|\uC751\uB2F5|\uCD9C\uB825|\uACB0\uACFC)\s*[:\uFF1A]\s*/i,"").trim()}async function j(e,o){let{candidates:t,generationRequestId:n,calledTool:s}=await G(B,e,o);for(let a of t){let u=H(a);if(u)return c("prompt_suggestion_generate"),{suggestion:u,generationRequestId:n,calledTool:s}}return c("prompt_suggestion_generate"),{suggestion:null,generationRequestId:n,calledTool:s}}function K(e,o){if(!e)return o4("empty",o),!0;let t=e.toLowerCase(),n=t.replace(/<[^<>]*>|[^\p{L}\p{N}\s()[\]\uFF08\uFF09\uFF3B\uFF3D\u3010\u3011\u3014\u3015]/gu," ").trim(),s=T(e),a=[["done",()=>t==="done"||/^\P{L}*(\u5B8C\u4E86(\u3057\u307E\u3057\u305F)?|\u5B8C\u6210\u4E86?|\uC644\uB8CC\uB428?)\P{L}*$/u.test(e)],["meta_text",()=>n==="nothing found"||n.startsWith("nothing to suggest")||n.startsWith("no suggestion")||/\bsilence is\b|\bstay(s|ing)? silent\b/.test(n)||/^\W*silence\W*$/.test(n)||/^\P{L}*(\u6C88\u9ED9|\u6C89\u9ED8|\u9759\u9ED8|\uCE68\uBB35|\u63D0\u6848(\u306A\u3057|\u306F\u3042\u308A\u307E\u305B\u3093)|\u7279\u306B(\u306A\u3057|\u3042\u308A\u307E\u305B\u3093)|[\u65E0\u6CA1\u6C92]\u6709?\u5EFA[\u8BAE\u8B70]|(\uC81C\uC548|\uD574\uB2F9)\s*\uC5C6\uC74C)\P{L}*$/u.test(n)],["meta_wrapped",()=>n===""||/^(\(.*\)|\[.*\]|\uFF08.*\uFF09|\uFF3B.*\uFF3D|\u3010.*\u3011|\u3014.*\u3015)$/.test(n)],["error_message",()=>t.startsWith("api error:")||t.startsWith("prompt is too long")||t.startsWith("request timed out")||t.startsWith("invalid api key")||t.startsWith("image was too large")],["prefixed_label",()=>/^\w+:\s/.test(e)],["typed_only_command",()=>bto.has(Lh(t)?.commandName??"")],["too_few_words",()=>{if(s>=2)return!1;if(e.startsWith("/"))return!1;let u=C(e);if(u>0)return u<2;return!new Set(["yes","yeah","yep","yea","yup","sure","ok","okay","push","commit","deploy","stop","continue","check","exit","quit","no"]).has(t)}],["too_many_words",()=>s>12],["too_long",()=>e.length>=100],["multiple_sentences",()=>/[.!?]\s+[A-Z]|[\u3002\uFF01\uFF1F]\s*[\p{L}\p{N}]/u.test(e)],["has_formatting",()=>/[\n*]|\*\*/.test(e)],["evaluative",()=>/thanks|thank you|looks good|sounds good|that works|that worked|that's all|nice|great|perfect|makes sense|awesome|excellent/.test(t)||/^\P{L}*(\u3042\u308A\u304C\u3068\u3046(\u3054\u3056\u3044\u307E\u3059|\u3054\u3056\u3044\u307E\u3057\u305F)?|\u52A9\u304B\u308A\u307E\u3057\u305F|[\u8C22\u8B1D][\u8C22\u8B1D][\u4F60\u60A8]?|\u611F\u8C22[\u4F60\u60A8]?|\u611F\u8B1D\u3057\u307E\u3059|\uAC10\uC0AC\uD569\uB2C8\uB2E4|\uACE0\uB9C8\uC6CC\uC694?)(\P{L}|\u7684|$)/u.test(e)||/(\u826F\u3055\u305D\u3046|\u3088\u3055\u305D\u3046|\u3044\u3044\u3067\u3059\u306D|\u770B\u8D77\u6765\u4E0D\u9519|\u592A\u597D\u4E86|\u5B8C\u74A7|\u5B8C\u7F8E|\uC88B\uB124\uC694)(\u3067\u3059|\u3067\u3059\u306D|\u3060\u306D)?\P{L}*$/u.test(e)],["claude_voice",()=>/^(let me|i'll|i've|i'm|i can|i would|i think|i notice|here's|here is|here are|that's|this is|this will|you can|you should|you could|sure,|of course|certainly|\u8BA9\u6211(?!\u4EEC)|\u6211\u6765|\u6211\u4F1A|\u6211\u5C06)/i.test(e)]];for(let[u,d]of a)if(d())return o4(u,o),!0;return!1}function V1l(e,o,t,n){let s=Math.round(o.length/(e.length||1)*100)/100,a=o.toLowerCase()===e.toLowerCase(),u=Math.max(0,Date.now()-t);l("tengu_prompt_suggestion",{source:w("sdk"),outcome:w(a?"accepted":"ignored"),prompt_id:w("user_intent"),...n&&{generationRequestId:Ce(n)},...a&&{timeToAcceptMs:u},...!a&&{timeToIgnoreMs:u},similarity:s})}function o4(e,o,t){l("tengu_prompt_suggestion",{...o&&{source:p(o)},outcome:w("suppressed"),reason:p(e),...t?.cacheColdBy&&{cacheColdBy:p(t.cacheColdBy)},prompt_id:w("user_intent")})}
export{rjs,wUt,hLr,I9i,gLr,KAn,M9i,K1l,V1l,o4};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var lls=Object.freeze({}),dls=Object.freeze({}),cls=Object.freeze({}),wnr=Object.freeze({}),bnr=Object.freeze({}),knr=Object.freeze({}),Enr=Object.freeze({}),uls=Object.freeze({}),fls=Object.freeze({}),pls=Object.freeze({}),mls=Object.freeze({}),hls=Object.freeze({}),gls=Object.freeze({});
export{lls,dls,cls,wnr,bnr,knr,Enr,uls,fls,pls,mls,hls,gls};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Ct}from"