// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-t5181d3f.js
// Offset: 248392232
// Region: 248392262 to 248392828

";function IWi(){let t=Ua().daemonStart?.rule;return t==="held"||t==="flag_unread"}function WMo(t){let r=Ua(),{daemonStart:e}=r;if(e===null||!IWi())return!1;if(r.firstSyncPromise===null)c("skills_sync_daemon_start",{trigger:p(t),cause:p(e.rule),wait_ms:Date.now()-e.bootedAt}),e.start();return r.firstSyncPromise!==null&&!r.firstRoundSettled}
export{IWi,WMo};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{oe}from"