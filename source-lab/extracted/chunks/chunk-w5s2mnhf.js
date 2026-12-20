// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-w5s2mnhf.js
// Offset: 197498398
// Region: 197498428 to 197499569

";function p(){i(Error("session.append: a compaction's rows are kept as made"))}function hZt(c,m,{owner:l,before:f,answerOrigin:u,signal:r,...s}={isHookable:!0}){let o;try{let t=GM(G9({...s,keep:()=>{},rows:()=>m}),c.filter((n)=>!(O_s in n)),{fills:!0,answerOrigin:u});if(!(t instanceof Promise))return;o=t.catch(p),o=r?on(o,r,Error).catch(()=>{}):o;let e=l??ya()?.conversation?.(s.agentId),a=(n=e?.rows())=>n?.findLast(Tn)?.uuid,[g,y]=[e?.cuts(),a(f)],d=Promise.withResolvers();return e?.inOrder(()=>d.promise),{stands:o.then(()=>e?.cuts()===g&&a()===y),[Symbol.dispose]:d.resolve}}catch{return p(),o&&{stands:o.then(()=>!0),[Symbol.dispose]:()=>{}}}}
export{hZt};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var Sto=(r)=>typeof r==="string"?r:r.map((o)=>({...o}));
export{Sto};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{FZa,pEe,yD}from"