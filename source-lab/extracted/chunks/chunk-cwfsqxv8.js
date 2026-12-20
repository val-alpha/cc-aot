// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-cwfsqxv8.js
// Offset: 197691928
// Region: 197691958 to 197697703

")]);let g=!!s.agentId,y=PQe(),k=lln(s.permissions()),D=Kmo()&&"planFilePath"in e?EOd(e.planFilePath):void 0,A=D!==void 0&&D!==k?.id?{id:D,title:void 0}:D!==void 0||!("plan"in e)?k:void 0,z=s.tools.find((i)=>i.mcpInfo?.docsConnector===!0&&i.mcpInfo.toolName===wvs),J=z?.name??"the Claude Docs connector's read tool",N=(A&&oe(A,J,void 0))??("plan"in e&&typeof e.plan==="string"?e.plan:void 0);if(y&&N===void 0)throw new O("The approval arrived without the plan, so plan mode was not exited. Call this tool again with the whole plan in the `plan` argument.");let T=VO(s.agentId);if(!y)KU(T),t1e([T],s.agentId),CQe(T);let R=N??await gun(s.agentId,s.storageV5),b;if(N!==void 0&&T){if(Iso(Mt,{file_path:T}),b=await uVa(T,N,s.storageV5),!y)if(b===void 0)c("plan_edit_save");else if(b.savedTo!==void 0)T=b.savedTo,a("plan_edit_save","moved_to_default_folder");else m("plan_edit_save","not_saved");IXs(s.storageV5)}let S=U(s),L=S?Object.values(s.tasks()??{}).find((i)=>Y(i,S.agentName)):void 0,X=s.teammateContext!==void 0&&s.permissions().mode==="plan";if(X&&L===void 0)throw new O("This teammate's task could not be found, so plan mode was not exited. Ask the lead to approve your plan.");let ae=X&&L?.permissionMode==="plan";if(S&&(S.planModeRequired||ae)){if(!R)throw new O(`No plan file found at ${T}. Please write your plan to this file before calling ExitPlanMode.`);let{agentName:i,teamName:I}=S,x=rss("plan_approval",Zse(i,I||"default")),E={type:"plan_approval_request",from:i,timestamp:new Date().toISOString(),planFilePath:T,planContent:R,requestId:x};if(await cN("team-lead",{from:i,text:_(E),timestamp:new Date().toISOString()},I,s.storageV5)===void 0)throw new O("Failed to write the plan approval request to the lead's inbox \u2014 plan not submitted; try again");if(L)q(L.id,s.taskRegistry,{requestId:x});else Ho().teamPermissions.pendingPlanApproval={requestId:x,answered:!1,planDigest:oWt(R)};return{data:{plan:R,isAgent:!0,filePath:T,awaitingLeaderApproval:!0,requestId:x}}}let G=null;{let i=s.permissions().prePlanMode??"default";if(i==="auto"&&!(h?.canPlanReturnToAutoMode(i)??!1)){let I=h?.getAutoModeUnavailableReason()??"circuit-breaker";G=h?.getAutoModeUnavailableNotification(I)??"auto mode unavailable",t(`[auto-mode gate @ ExitPlanModeV2Tool] prePlanMode=${i} but plan may not return to it (reason=${I}) \u2014 falling back to default on plan exit`,{level:"warn"})}}if(G)r?.({type:"notification",notification:{key:"auto-mode-gate-plan-exit-fallback",text:`plan exit \u2192 default \xB7 ${G}`,priority:"immediate",color:"warning",timeoutMs:1e4}});let H=s.permissions();if(H.mode==="plan"&&s.teammateContext===void 0){bJ(!0),ore(!0);let i=H.prePlanMode??"default";{if(i==="auto"&&!(h?.canPlanReturnToAutoMode(i)??!1))i="default";let j=i==="auto",v=w?.isAutoModeActive()??!1;if(w?.setAutoModeActive(j),v&&!j)Fj(!0)}let I=i==="auto",x=H.strippedDangerousRules,E=i,F;if(s.setToolPermissionContext((j)=>{let v=j;if(I)v=h?.stripDangerousPermissionsForAutoMode(v)??v;else if(x)v=h?.restoreDangerousPermissions(v)??v;if(i==="bypassPermissions"){let W=h?.guardPermissionModeChange(i,j);if(W===void 0||!W.ok)E="default",F=W?.error}return{...v,mode:E,prePlanMode:void 0,planEnteredBy:void 0}}),E!==i){if(t("[ExitPlanModeV2Tool] prePlanMode=bypassPermissions is no longer available \u2014 falling back to default on plan exit",{level:"warn"}),F)r?.({type:"notification",notification:{key:"bypass-unavailable-plan-exit-fallback",text:`plan exit \u2192 default \xB7 ${F}`,priority:"immediate",color:"warning",timeoutMs:1e4}})}uze({from:"plan",to:E,trigger:"exit_plan_mode"},s.agentContext)}let C;if(A&&!g&&S===void 0){let i=bOd.read;if(A.id!==k?.id)a("plan_doc_read","not_on_record");else if(!z)a("plan_doc_read","no_read_tool");else if(!i)a("plan_doc_read","no_reader");else C=await d?.(i,{id:A.id,tool:z})}let re=zi()&&s.tools.some((i)=>mt(i,_t))&&!X7s(kn,s.tools);return{data:{plan:A&&C?.text!==void 0?oe(A,J,C.text):R,isAgent:g,filePath:y||b&&!b.savedTo?void 0:T,hasTaskTool:re||void 0,planWasEdited:N!==void 0&&!y||void 0},...C?.attachments.length&&{newMessages:C.attachments},...b&&!y&&{newMessages:[wu(b.notice,"warning")]}}}}},mapToolResultToToolResultBlockParam({isAgent:o,plan:e,filePath:r,hasTaskTool:d,planWasEdited:s,awaitingLeaderApproval:w,requestId:h},g){if(w)return{type:"tool_result",content:`Your plan has been submitted to the team lead for approval.

Plan file: ${r}

**What happens next:**
1. Wait for the team lead to review your plan
2. You will receive a message in your inbox with approval/rejection
3. If approved, you can proceed with implementation
4. If rejected, refine your plan based on the feedback

**Important:** Do NOT proceed until you receive approval. Check your inbox for response.

Request ID: ${h}`,tool_use_id:g};if(o)return{type:"tool_result",content:'User has approved the plan. There is nothing else needed from you now. Please respond with "ok"',tool_use_id:g};if(!e||e.trim()==="")return{type:"tool_result",content:"User has approved exiting plan mode. You can now proceed.",tool_use_id:g};let y=n1r(Boolean(d)),k=s?"Approved Plan (edited by user)":"Approved Plan";return{type:"tool_result",content:`User has approved your plan. You can now start coding. Start with updating your todo list if applicable${r===void 0?s?`

The edit could not be saved to the plan file, so work from the text below.`:"":`

Your plan has been saved to: ${r}
You can refer back to it if needed during implementation.`}${y}

## ${k}:
${e}`,tool_use_id:g}}});
export{zJe,ZVs,Jto,via,JYl,t1r,QYl,ZYl,n1r,DSe};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{ft}from"