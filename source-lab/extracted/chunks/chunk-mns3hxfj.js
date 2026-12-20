// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-mns3hxfj.js
// Offset: 237045516
// Region: 237045546 to 237046469

";function yLo(e,o,l,i,d=[]){w9("conversation_reset"),ine("conversation_reset"),qS(vte),DIt(),TGn(),vGn(),Z5r.drop(i),fpn();let r=j();for(let s of Ggt(e.sessionHooksRegistry,r))e.sessionHooksRegistry.remove(r,"Stop",s);l(),Yut(),e.markConversationRemote?.(),ogt(e.readFileState),_we(e.memorySelector),mkn(),lCt(o);let m=D_s(o);if(m)a("teleport_resume_history","summarized_rows_absent");else c("teleport_resume_history");let p=m?[It(M_s,"warning")]:[],n=s9s(_on(o));RRr(i,r,[...n,...p].map((s)=>s.uuid)),e.applyMessageOp({type:"replace-all",messages:[...n,...p]}),hw.get()?.restore([]),_Se(!0),Et().markIncomplete(void 0,vat),JQs(o,d);let t=Ols(o);if(t!==void 0&&t!==r)Et().recordDerivedFrom([Oz(t,"teleport")])}
export{yLo};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import"