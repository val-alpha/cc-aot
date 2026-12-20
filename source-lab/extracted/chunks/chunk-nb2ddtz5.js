// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-nb2ddtz5.js
// Offset: 200597762
// Region: 200597792 to 200598189

")]),c=await Promise.all(n.map((u)=>s(u,o))),[i]=c.flat();return i?.repository===void 0?i?.path:`${i.path} (part of the repository at ${i.repository})`}async function pe(e,n){if(!process.stdin.isTTY||!process.stdout.isTTY||k1t(e).verdict!=="untrusted"||!Nb(e,ue()))return;let[{createRoot:s},{getBaseRenderOptions:o},{agentsTrustDecision:c,ensureAgentsWorkspaceTrust:i}]=await Promise.all([import("