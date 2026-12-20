// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-vbp4ck2k.js
// Offset: 248391046
// Region: 248391076 to 248392139

";var r="anthropic/renderUnderSessionRules";function NTc(){return{experimental:{[r]:{v:1}}}}var g=f(()=>u({experimental:u({[r]:u({v:x(1)})})}));var a=f(()=>Le({v:x(1),permissionContext:l4(),offersHandOff:M(),classifiesEveryCall:M(),grantsApply:M()}));function XWi(n,i,t){let e=xK(n)?void 0:a().safeParse(n).data;if(e===void 0||i===void 0)return;let{mode:o,...s}=e.permissionContext;if(!(o==="default"||o==="dontAsk"||o==="acceptEdits"||o==="auto"&&e.offersHandOff)||Object.values(s.alwaysAllowRules).some((l)=>l.length>0)||s.strippedDangerousRules!==void 0||s.additionalWorkingDirectories.$map.length>0||s.trustedNetworkDirectories!==void 0)return;return{offersHandOff:e.offersHandOff,classifiesEveryCall:e.classifiesEveryCall,toolPermissionContext:{...cVe(yK(e.permissionContext,i,we(),t)),...!e.grantsApply&&{pollEventDeliveryGuard:!0}}}}
export{NTc,XWi};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{p}from"