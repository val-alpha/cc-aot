// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-x3r7bs8z.js
// Offset: 229979055
// Region: 229979085 to 229980763

"),I=await E(e,g);switch(I.kind){case"elsewhere":return{handle:void 0,why:"elsewhere",line:void 0};case"unknown":return I.why==="not_looked"?{handle:void 0,why:"not_looked"}:{handle:void 0,why:"elsewhere_unknown"};case"nowhere":return fs(I)}}catch(R){return t(`[headlessCloud] could not check this computer's session records: ${d(R)}`,{level:"warn"}),{handle:void 0,why:"lookup_failed"}}}async function Ao(e,s,o,h,g){let y=o.latestSequenceNum,v=y!==void 0?y:h?()=>mVe(e,s,{recoverDeviceProof:!0}).then(fo):await mVe(e,s).then((E)=>()=>fo(E)),k=h?mo:mo.slice(0,1),R=Date.now()+ba;for(let E=0;;E+=1)try{return await v()}catch(I){if(I instanceof e0s)throw new A(sEe(),"untrusted device");let D=k[E],H=I instanceof $t||I instanceof iB;if(D===void 0||E>0&&(H||Date.now()+D>R))throw I;if(t(`[headlessCloud] stream position unreadable, retrying (${E+1}/${k.length}): ${H?"refused":"failed"}`),await W(o.positionRetryMs??D,g),g?.aborted)throw I}}class $t extends Error{}async function fo(e){let s=await LFt(e,1);if(s===null)throw e.refused?new $t("the session history could not be read"):Error("the session history could not be read");let o=s.newestSequenceNum??s.events.at(-1)?.sequenceNum;if(o)return o;if(s.events.length>0||s.hasMore||(s.droppedRows??0)>0)throw new $t("the newest event could not be read");return 0}var mo=[500,2000,4000],ba=1e4;
export{iLs,tDo,wPl,JTr,aLs,lLs,dLs,CGi,cLs,uLs,fLs,pLs,mLs,hLs,gLs,_Ls,iAc,RGi,xGi,aAc};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{uLs,fLs,pLs,mLs,hLs,gLs,_Ls,iAc,RGi,xGi,aAc}from"