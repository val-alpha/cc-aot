// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-hr59snfs.js
// Offset: 202283623
// Region: 202283653 to 202284521

").then(({Onboarding:F})=>e(F,{host:n.host,orgConfigGateFollows:!0,onDone:({skippedSignIn:G})=>{if(b.onboardingSkippedSignIn=G,Vpc(_),Kve()&&!$t()){let j=process.argv.slice(2);if(j.at(-1)?.trim().toLowerCase()==="/login"&&!j.at(-2)?.startsWith("-"))j.pop();qee({args:j,failedLine:fe,preSpawn:()=>process.stdout.write(`
Claude Code is restarting: after a sign-in to your organization, only a new session sends requests.

`)},_).catch((Y)=>(t(`Couldn't restart after the organization sign-in: ${d(Y)}`,{level:"error"}),m("auth_hybrid_sign_in","restart_refused"),br(0,"other",{finalMessage:fe}))).catch((Y)=>{t(`Couldn't end the start after the organization sign-in: ${d(Y)}`,{level:"error"})});return}h()}}))},(h)=>{if(r.CLAUBBIT)return null;if(O=Ri(),O&&!iQt())return null;return K=!0,(O?Promise.resolve(!1):h6l()).then((w)=>{if(w)return f7t(!0),null;return ae(import("