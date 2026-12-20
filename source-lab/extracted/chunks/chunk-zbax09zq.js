// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-zbax09zq.js
// Offset: 189651497
// Region: 189651527 to 189652273

")]);if(h(s.url)!==null&&await AIt(s.url)===null)return y(g.toolUseId,()=>o(s,g))}return o(s,g)},permissionCheckFailureDecision(s){if(!b(s)||!con(s))return;return{behavior:"deny",message:"Nothing was fetched. A PermissionRequest hook approved this fetch with arguments attached that WebFetch cannot check. Have the hook approve without sending arguments back, or send back only url, prompt and offset.",decisionReason:{type:"safetyCheck",reason:"A PermissionRequest hook approved this fetch with arguments WebFetch cannot check, so the fetch did not run.",classifierApprovable:!1}}},async validateInput(s){let g=r6r();if(g!==null)return{result:!1,message:g,meta:{reason:"refused"},errorCode:2};let{url:h}=s;{let{isInvitationLink:y}=await import("