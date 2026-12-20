// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-rkme6cka.js
// Offset: 210951819
// Region: 210951849 to 210952481

"),T=new m({...c,...!r.AWS_BEARER_TOKEN_BEDROCK&&{authSchemePreference:["sigv4"]}}),A=[],k;do{let h=await cn(T.send(new _({...k&&{nextToken:k},typeEquals:"SYSTEM_DEFINED"})),i,x);for(let C of h.inferenceProfileSummaries??[])if(C.inferenceProfileId?.includes("anthropic"))A.push(C.inferenceProfileId);k=h.nextToken}while(k);return{status:"ok",identity:S,profiles:A}}catch(a){return{status:"error",...Dr(a,t,i)}}}async function re(t,n){return GRr(()=>Ar(t),n,(i)=>i instanceof Error&&(i.message===x||_e(i))?"network":"auth","bedrock")}async function Ar(t){let[{AnthropicBedrock:n},{getProxyFetchOptions:i}]=await Promise.all([import("