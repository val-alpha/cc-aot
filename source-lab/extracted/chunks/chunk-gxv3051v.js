// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-gxv3051v.js
// Offset: 203522705
// Region: 203522735 to 203523569

";var x8a="CheckAgainstSchema",P8a=f(()=>Le({schema:xm(),value:ce()})),t=2*Rve,m=f(()=>u({invalid:n().max(t).optional(),mismatch:n().max(t).optional()}));async function dVd(e,o){let{cmd:i,prefixArgs:c}=Xc({pinToCurrentBinary:!0}),{stdout:s,code:a}=await ut(i,[...c,"--check-against-schema"],{cwd:"/",env:{HOME:"/nonexistent",PATH:r.PATH,NODE_ENV:"production",USER_TYPE:"external"},extendEnv:!1,input:_(P8a().parse(e)),abortSignal:o,timeout:30000,maxBuffer:1e5,killOutright:!0});if(a!==0)throw Error("The value could not be checked in the tool container.");return{summary:"Checked a value",output:m().parse(ee(s))}}
export{x8a,P8a,dVd};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import"