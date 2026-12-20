// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-r7dnbfav.js
// Offset: 202291369
// Region: 202291399 to 202291797

")]);A??=await _(n);let W=A[k];if(W===void 0||u.has(W.path)||f.includes(n))return null;let B=await P();return e(x,{atStartup:!0,folder:W,onLeaveOut:B===void 0?()=>{f.push(n),T()}:void 0,onAnswer:(b)=>{if(b){u.add(W.path),T();return}a("added_folder_leave_out",B??"cancelled"),br(1,"other",{finalMessage:Ie([...f,n])})}})})}async function ae(n){let[u,{FullPageNotice:f}]=await Promise.all([n,import("