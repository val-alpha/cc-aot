// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-2yath9qt.js
// Offset: 227888547
// Region: 227888577 to 227889925

");S=(n["shared/managed-agents-secure.md"]??"").split(`
`).filter((s)=>s.startsWith("ant beta:")).flatMap((s)=>{let t=L(s),r=t?.indexOf("--transform")??-1,m=r===-1?void 0:t?.[r+1];return t!==void 0&&m?[{words:t,transform:m}]:[]})}return S}async function z(n,s){if(n?.kind!=="simple"||n.laterLoopPassesDiffer===!0)return!0;for(let t of n.commands.flatMap(({argv:r})=>r))if(/\bdo\b/.test(t)&&/\s/.test(t)&&(s.left--<=0||await z(await kk(t),s)))return!0;return!1}function G(n){return oe.has(n.type)||n.children.some((s)=>G(s))}function L(n){let s=n.replace(/^[ \t\n]+|[ \t\n]+$/g,"");if(!new RegExp(`^(?:${D})(?:[ \\t]+(?:${D}))*$`).test(s))return;return[...s.matchAll(new RegExp(D,"g"))].map((r)=>r[1]??r[2]??"")}function j(n){return{hookSpecificOutput:{hookEventName:"PreToolUse",permissionDecision:"deny",permissionDecisionReason:n}}}async function ce(n){let s=await U(n);if(Object.keys(s).length>0||!("tool_input"in n)||!b(n.tool_input)||typeof n.tool_input.command!=="string")return s;let t=Vyd(n.tool_input.command);return t===n.tool_input.command?s:U({...n,tool_input:{...n.tool_input,command:t}})}export{Oe as registerManagedAgentsSecureGuard};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import"