// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-pv6s0rjh.js
// Offset: 237004171
// Region: 237004201 to 237004995

";function m(){return r.CLAUDE_JOB_DIR}async function g$r(n,e,s){l("tengu_bg_agent_action",{action:w("stop"),source:p(n),jobSessionId:Ce(j())}),UIo(void 0);let o=m();if(Gt()&&o){let i=new Date().toISOString(),t=await Ii(o,e);if(t&&!Nu(t))await am(o,{...t,state:"stopped",detail:"stopped from session",tempo:"idle",needs:void 0,block:void 0,inFlight:void 0,updatedAt:i,firstTerminalAt:t.firstTerminalAt??i},e).catch($p);else await BZt(o,e);if(cFe())process.stdout.write(q6e(s??"Session stopped."))}return c("job_stop_self"),br(0,"prompt_input_exit",{suppressResumeHint:!0})}
export{g$r};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{YHn}from"