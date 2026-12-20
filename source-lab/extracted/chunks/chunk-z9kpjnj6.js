// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-z9kpjnj6.js
// Offset: 220537230
// Region: 220537260 to 220538992

"),r=e[0];if(r===void 0||e.length>1||!n.test(r))a("usage: claude daemon remote-control stop-shell <id> (`claude daemon status` lists the ids)");let o=await t(r);if(o==="ended")return g(`${r} had already ended: the process that served it is gone and nothing of the command is still running`),await qr("daemon_rc_stop_shell"),is(0);if(o===void 0)a(`no background command ${r} is running for a cloud session on this computer`);if(o.ownerGone)a(`${r} was left behind by a serving process that is gone, so nothing can be asked to stop it. If pid ${o.pid} is still that command, stop it and what it started yourself: kill -- -${o.pid}`);let i=await s(r);if(i==="stopped")g(`stopped ${r}`),await qr("daemon_rc_stop_shell");else E(`${r} ${{unanswered:"has not stopped: the process that owns it did not answer within 10 seconds, and the request is withdrawn",pending:"had not stopped after 10 seconds and the request could not be withdrawn: it may stop yet. `claude daemon status` shows whether it is still running",not_asked:"was not stopped: the request could not be written to ~/.claude/state/served-calls"}[i]}`),await rn("daemon_rc_stop_shell",i);return is(i==="stopped"?0:1)}async function we(e,n=aY(),t){let s=await I(n,t),r=await T(t);if(e){g(_(A(s,r),null,2));return}x(s),B(r)}async function ve(e,n,t=aY(),s){if(e==="remote-control"&&n[0]==="stop-shell"&&_he())return z(n.slice(1));let r=N(e,n);if(e==="scheduled")return U(r,t,s);return H(r,t,s)}export{ve as handleCliKind,we as handleListAllKinds,he as isScheduledCleanup};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{S2o}from"