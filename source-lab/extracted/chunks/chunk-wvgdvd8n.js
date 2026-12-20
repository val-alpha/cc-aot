// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-wvgdvd8n.js
// Offset: 195380568
// Region: 195380598 to 195382121

")]);n({storageV5:s}),await g(p(s)),await f(s),await Wze(s)}let a=d(AJe()),u=Fg()?[]:[process.argv[1]],l=adt(e);if(l!==void 0)return await rn("cli_self_hosted_doctor","prompt_read_as_tool_list"),Ss(l,"prompt_read_as_tool_list");let c=Ivr(e)?[]:[k],h=[...u,...c,"--append-system-prompt",a,"--tools",w,"--permission-mode","default",...e];if(r.DEBUG)console.error("[self-hosted-runner:doctor] spawning:",_({argv:[process.execPath,...h.map((n)=>n===a?`<${a.length} chars>`:n)]}));let t=m(process.execPath,h,{stdio:"inherit"});if(t.error)return console.error(`[self-hosted-runner:doctor] failed to spawn child: ${t.error.message}`),await rn("cli_self_hosted_doctor","spawn_failed"),is(1);if(t.status!==null&&t.status!==0||t.signal)console.error(`[self-hosted-runner:doctor] child exited with status ${t.status??"(null)"}${t.signal?`, signal ${t.signal}`:""}`),await rn("cli_self_hosted_doctor",t.signal?"child_signal":"child_nonzero");else await qr("cli_self_hosted_doctor");return console.error("[self-hosted-runner:doctor] To continue diagnosis, re-run `claude self-hosted-runner doctor` \u2014 resuming the session with `claude --resume`/`-c` will not re-enable the doctor tools."),is(t.status!==null?t.status:1)}export{W as selfHostedRunnerDoctorMain};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{$8n,$vc,Uvc,Bvc,Eji,Mvr,WMs,AMo,vpc,Tpc,jvc,Wvc,Gvc,zvc,lVe,Kvc,Vvc}from"