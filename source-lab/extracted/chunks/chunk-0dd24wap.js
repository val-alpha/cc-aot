// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-0dd24wap.js
// Offset: 195711344
// Region: 195711374 to 195711891

"),x=null,j=!1,H=(o)=>{if(typeof process.send!=="function")return;try{process.send(o)}catch{}},ne=(o)=>H({type:"rc_busy",busy:o}),ie=()=>{if(x!==null)clearInterval(x),x=null},U=(o)=>{let l=o>0;if(l!==j)j=l,ne(l);if(l){if(x===null)x=setInterval((E)=>E(!0),Oe,ne),x.unref?.()}else ie()},se=D("tengu_daemon_upgrade_defer_busy",!0),ue=null,V=()=>{},le=new Promise((o)=>{V=o}),ce=(o)=>{if(te(o))ue=ke(o)??null,V()};process.on("message",ce);let de=async()=>(await Promise.race([le,W(Ie)]),ue),G,s,y;try{let o=await import("