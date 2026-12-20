// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-jrzx2qtg.js
// Offset: 193506232
// Region: 193506262 to 193507844

")]),{name:m}=_(n),p=[...a(),...d()].filter((h)=>!u.includes(h)&&C(m,[h]));if(p.length===0||p.some(l))return;Zn(`/${m} isn't available in this launch. Claude Code stopped because output isn't going to a terminal and ${s}. Nothing from this folder ran.
${f.get(m)??`Run claude /${m} at a terminal with output not redirected`}. ${o}.`,void 0,"terminal_command_in_piped_launch")}async function g3i(n,t){await wBs(n,t,_Bs,"The debug option took that command as its value, so it would not run. To start a session, run this line at a terminal or, if you trust this folder, add -p and a prompt: -p runs the folder's hooks and settings")}function adt(n){let t=gUr(n);if(t===void 0||S(O,!0)===!1)return;let{option:e,problem:o,fix:s}=t;return`${o} \xB7 ${s}
`+`Claude Code stopped before granting tools \xB7 for a tool list, use one value, such as ${e} "Read,Grep"`}async function mQt(n,t){let e="this folder isn't trusted, so no prompt could ask you to trust it";try{if(await $8e(ae()?t?.backend:void 0),Ri()||S(n,!0)===!1)return}catch(o){i(o),e="Claude Code couldn't read its config, so it can't tell whether this folder is trusted"}return e}function c(){return kMo().filter(({flag:n})=>n==="--debug"||n==="-d").map(({word:n})=>n)}function g(n,t){return oji.has(n)||t.commands.some((e)=>e.name()===n||e.aliases().includes(n))}
export{_Bs,u3i,f3i,p3i,yBs,m3i,h3i,SBs,wBs,g3i,adt,mQt};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{xe}from"