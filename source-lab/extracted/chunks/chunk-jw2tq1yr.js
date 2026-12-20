// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-jw2tq1yr.js
// Offset: 225332694
// Region: 225332724 to 225333559

"),B=Array(z.length),be=await Promise.all(z.map((i,m)=>Oe(async()=>{if(D.aborted){B[m]={path:i,error:"aborted"};return}let S=await ne(i);if(typeof S==="string"){B[m]={path:i,error:S};return}let I=await Abe(i,Jte,S.judgedName);if(I===null){B[m]={path:i,error:nrs};return}let _=Ve(I),X=await ke(I,K[m],"application/octet-stream",D,void 0,o.credentials);if(typeof X!=="string"){B[m]={path:i,size:I.length,error:X.error};return}return B[m]={path:i,size:I.length,sha256:_,file_uuid:X},{file_uuid:X,file_name:K[m],is_image:dBe.test(i),file_size:I.length,sha256:_,media_type:uRe(K[m])}})));if(D.aborted)throw new Pe;let V=be.filter((i)=>i!==void 0);if(V.length===0)return U(`No files could be uploaded for transfer to ${a.label}.`,B);let{postInterClaudeMessage:Ne,isLikelyStaleBridgeError:ve,bridgeSendFailureMessage:Ie}=import.meta.require("