// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-7cpx77c6.js
// Offset: 242334427
// Region: 242334457 to 242335219

";function c4e(t,r){return`${Ya(t)??""}/${Ya(r)??""}`}function kYs(t){return Ya(t)??""}function Fzr({serverName:t,toolName:r,mcpTaskId:o,toolUseId:n,pollIntervalMs:s,abortController:a,backgroundedToDeliverMessage:i,protocol:p,driveAbortController:c,ttlExpiresAt:l}){let e=FR("mcp_task");return{...yk(e,"mcp_task",c4e(t,r),n),type:"mcp_task",status:"running",serverName:t,toolName:r,mcpTaskId:o??e,mcpStatus:"working",pollIntervalMs:s,abortController:a,backgroundedToDeliverMessage:i,protocol:p,driveAbortController:c,ttlExpiresAt:l}}
export{c4e,kYs,Fzr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{ave}from"