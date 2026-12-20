// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-xfekg7c7.js
// Offset: 225141858
// Region: 225141888 to 225142383

";var bCn={unreachable_elevated:{denyReason:"target is an elevated-security session unreachable from a cloud session",errorClass:"bridge_auth"},recipient_gate_off:{denyReason:"target session reports it cannot receive cross-session messages",errorClass:"recipient_gate_off"}};function UUt(e,s,n){let{kind:o,sessionId:i,label:r}=s,t;if(o==="unknown")t=Y9o(e,i,r,n);else if(o==="remote-control"){let{isRemoteControlPeerUnreachableFromHere:u,formatUnreachableElevatedRefusal:m}=import.meta.require("