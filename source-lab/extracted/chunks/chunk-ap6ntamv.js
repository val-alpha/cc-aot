// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-ap6ntamv.js
// Offset: 247186564
// Region: 247186594 to 247187189

")]);return e(t)!==void 0&&o().length===0}async function et(t,e,o,s=j){let{names:c,inProjectFolder:a}=D().parse(t),[d,l]=a?["_project-files",""]:["_outputs","outputs"],m=(await Promise.all((await z(s).catch(()=>[])).filter((r)=>r.endsWith(d)).map((r)=>h(S.join(s,r,l)).catch(()=>[])))).flat();if(m.length===0)return{summary:"no_records",output:{status:"no_records"}};let p=await T(c,m,!a);if(p.length===0)return{summary:"none_waiting",output:{status:"none_waiting"}};if(a)return{summary:"still_waiting",output:{status:"still_waiting"}};let{MOST_FSYNCS_NOT_ENDED:A,settleOnMount:E}=await import("