// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-5hjb9e14.js
// Offset: 208507686
// Region: 208507716 to 208508300

";function jFt(o){return mc()&&!o}async function Q9n(o,e){let t=sr();if(!t)return!1;return wsn("cloud_workflow_stop",()=>t.sendControlRequest({subtype:"stop_task",task_id:o})).then(()=>!0,(r)=>{let n=Na(d(r),{maxCodeUnits:_J});return e({key:"cloud-workflow-stop",kind:"feedback",text:`Couldn't stop the workflow: ${n}`,color:"error",priority:"immediate"}),!1})}
export{jFt,Q9n};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{w}from"