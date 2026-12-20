// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-zq960pzd.js
// Offset: 228339728
// Region: 228339758 to 228340368

";function lAr(e,o,a,r,s){let i=uqe(o,a);if(i&&!ms(i.status)){if(FCn(i.id,e.prompt,r,{kind:"task-notification"}),e.finalRunNotice!==void 0)FCn(i.id,e.finalRunNotice,r,{kind:"task-notification"});s();return}t(`[ScheduledTasks] teammate ${o} gone, removing orphaned cron ${e.id}`),Lan([e.id]).catch((n)=>t(`[ScheduledTasks] failed to remove orphaned cron ${e.id}: ${SJo(n)}`,{level:"error"}))}
export{lAr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{r}from"