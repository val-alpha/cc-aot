// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-6scs58av.js
// Offset: 223331200
// Region: 223331230 to 223332095

";function exn(){return Gt()?"bg":Ru()?"teammate":QY()?"remote":vl()?"desktop":bg()==="claude-vscode"?"vscode":null}
export{exn};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function ime(n,t){return Object.keys(n).filter((e)=>!t.includes(e)&&Reflect.get(n,e)!==void 0)}function Lqe(n,t,e){let s=ime(t,e);if(s.length===0)return;let i=e.filter((r)=>r!=="action").map((r)=>`\`${r}\``).join(", ");return{result:!1,message:`action "${n}" takes only ${i} \u2014 remove ${s.join(", ")}.`,errorCode:8}}
export{ime,Lqe};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{ug}from"