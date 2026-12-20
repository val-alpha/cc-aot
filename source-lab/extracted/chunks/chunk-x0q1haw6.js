// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-x0q1haw6.js
// Offset: 186226383
// Region: 186226413 to 186227355

";var t=300000;function sns(){return r.CLAUDE_CODE_BRIEF||Yge("tengu_kairos_brief",!1,t)}function OMc(e){if(!e.includes(Ic)&&!e.includes(g_e))return!1;if(ftt())return!1;return sns()}function KC(){return Dye()&&sns()||bFa()}var n=`In brief mode, plain assistant text is hidden from the user \u2014 only ${Ic} reaches them. Call it now with your substantive reply for this turn. Do not mention this reminder; the message should read as if you wrote it unprompted, addressing only what the user actually asked. If you genuinely have nothing useful to tell the user, you may end the turn without calling it.`;function IMc(){let e=S("tengu_kairos_brief_stop_hook_text","");return typeof e==="string"&&e.length>0?e:n}
export{sns,OMc,KC,IMc};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{ie}from"