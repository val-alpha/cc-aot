// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-684wz6qg.js
// Offset: 202290693
// Region: 202290723 to 202291328

"),A={accepted:new Set,declined:[],whyNoMeansExit:async()=>u.onboardingShown?"first_run":(await P()).whyAddedFoldersCannotBeLeftOut(n)},k=async()=>{if(A.declined.length===0)return null;let T=`Couldn't restart Claude Code. ${Ie(A.declined)}`,{startWithoutAddedFolders:_}=await P();return await _(A.declined,T,f),await br(1,"other",{finalMessage:T}),new Promise(()=>{})};return n.length===0?[]:[...C(n).flatMap((T)=>ze(T,A)),k]}function ze(n,{accepted:u,declined:f,whyNoMeansExit:P}){let A;return[0,1].map((k)=>async(T)=>{let[{foldersToTrustForFlag:_},{AddedFolderTrustPrompt:x}]=await Promise.all([import("