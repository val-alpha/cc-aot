// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-3fm2wz81.js
// Offset: 197601305
// Region: 197601335 to 197602964

");return U({request:E,messages:me.messages,storageV5:me.toolUseContext.storageV5,host:me.toolUseContext.session?.host,credentials:me.toolUseContext.credentials})},streamInput:async(E)=>{try{for await(let U of E){let{type:q,...K}=U;Rt({type:"turn",...K})}}finally{Ot()}},readFile:async(E,U)=>{if(me===null)return null;try{return await vvt(E,U?.maxBytes,me.toolUseContext.getAppState().toolPermissionContext,{encoding:U?.encoding})}catch{return null}},close:Ot})}function Ws(){let e=Object.values(uK()),s=(o)=>e.reduce((y,g)=>y+o(g),0);return{...B_,input_tokens:s((o)=>o.inputTokens),output_tokens:s((o)=>o.outputTokens),output_tokens_details:{thinking_tokens:s((o)=>o.thinkingTokens??0)},cache_read_input_tokens:s((o)=>o.cacheReadInputTokens),cache_creation_input_tokens:s((o)=>o.cacheCreationInputTokens),cache_creation:{ephemeral_5m_input_tokens:s((o)=>o.cacheCreationEphemeral5mInputTokens??0),ephemeral_1h_input_tokens:s((o)=>o.cacheCreationEphemeral1hInputTokens??0)},server_tool_use:{...B_.server_tool_use,web_search_requests:s((o)=>o.webSearchRequests)}}}function bo(e){if(nq(e))return!0;if(e.type!=="user"||e.turnCompanion!==!0)return!1;let s=e.message.content;return!(Array.isArray(s)&&s.length>0&&s.every((o)=>o.type==="tool_result"))}
export{$Dr,RBl,nAe,j8i,E1s,$Qn,v1s,UDr,UQn,gdt,o$o,r$o,BQn,T1s,OEt,A1s,fJe,IAn,W8i,G8i,ZUe,IEt,_dt,z8i,BDr,xBl,C1s,DMe,R1s,jQn,jDr,x1s,P1s,PBl,MEt,K8i,WDr,O1s,I1s,GDr,V8i,MAn};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Re}from"