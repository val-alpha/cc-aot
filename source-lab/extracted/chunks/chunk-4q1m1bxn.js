// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-4q1m1bxn.js
// Offset: 245086245
// Region: 245086275 to 245087034

"),g=(I,M)=>({listed:o,input:I,toolPermissionContext:X(M),callTool:s(M),signal:M.abortController.signal,session:M.session}),y=e.validateInput;e.validateInput=async(I,M)=>(await h()).validateToolFileInputs(o,y,I,M);let E=e.call;e.call=async(I,M,...R)=>{let{argsWithFileInputs:D}=await h(),U=await D({...g(I??{},M),toolUseId:M.toolUseId,nobodyAsked:R[3]?.mcpCallMeta?.[S4e]===!0,permissionPhase:M.permissionPhase,allowGivenBy:M.allowGivenBy});return E(U,M,...R)};let P=e.askInputPreparer;if(e.askInputPreparer=async(I,M,R)=>(await h()).fileInputAskPreparer({...g(I,M),toolUseId:R})??P?.(I,M,R),K())Ou()?.applyArtifactFileCard(e,o.meta,o.client)}function Pu(e,o,s){if(s.name===zr&&K())Ou()?.keepListingOfTextTool(e,o,s)}function Ou(){return import.meta.require("