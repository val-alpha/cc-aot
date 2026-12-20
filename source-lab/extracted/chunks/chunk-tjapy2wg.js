// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-tjapy2wg.js
// Offset: 181052744
// Region: 181052774 to 181053535

";var Wg=(o)=>o.name===UOe&&Sd(o);var Yk=(o)=>{let e=o.startsWith("classic.")||o==="tool.describe"||o==="tool.call"||o==="tool.run"||o==="tool.check";return J().loadedModules.filter((t)=>!(e&&Wg(t))&&!(o==="tool.check"&&t.name===P2t&&Sd(t)))};var K4=(o,e=Yk("tool.call"))=>Ai("tool.call",{tool:o},e)||Ai("tool.run",{tool:o},e);var a="toolu_01AAAAAAAAAAAAAAAAAAAAAA",eRe=(o,e,t=a)=>Ai("tool.check",o,e)||Ai("tool.judge",{...o,tool_use_id:t},e.flatMap((r)=>[r.matcherFor("tool.judge")].flat(1/0).map((l)=>({...r,matcherFor:()=>l}))));
export{Wg,Yk,K4,eRe};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{zl}from"