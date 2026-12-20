// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-49p398dh.js
// Offset: 250176936
// Region: 250176966 to 250177684

";var vpe="repo_rules_unread";function Yji(e,o){let t=SUe(e,o.meta);return t instanceof Promise?t.then((r)=>s(r,o)):s(t,o)}function s(e,o){if(e.refused!==void 0)return(e.refused.cause==="repo_rules_read_failed"?m:a)("mcp_serve_file_call",e.refused.cause),vpe;return e.repoRules===void 0?o.launchPermissionContext:n(o.launchPermissionContext,e.repoRules,o)}function n(e,o,{session:t}){let r=e??dd();return{...r,...JWi({alwaysDenyRules:{},alwaysAskRules:{}},r,bi(t).originalCwd,o,"upload")}}
export{vpe,Yji};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{vpe,Yji}from"