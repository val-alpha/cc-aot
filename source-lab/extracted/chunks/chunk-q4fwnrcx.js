// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-q4fwnrcx.js
// Offset: 217970110
// Region: 217970140 to 217970384

"),r=p[n],o=[];for(let t of r){let{featureLabel:u,verb:y}=e.policyKeyLabel(t),i=e.policyDeniedReason(t,u,y);if(i===null)return null;o.push(i)}let[s]=r;if(s===void 0)return{cause:"policy",reason:a};let{logOrgPolicyDenied:c}=import.meta.require("