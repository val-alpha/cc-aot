// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-barsqwx3.js
// Offset: 189669915
// Region: 189669945 to 189670783

")).mcpReadToolsForHiddenBuiltIn(Je!==void 0),Ze=(xo,Fo)=>{let uo=s.permissions();return(xo==="deny"?Xo(uo,mw):Ci(uo,mw))??ze(uo,Me,e,xo,{action:"read",...Fo&&{read:Fo}})??(Je===void 0?null:ze(uo,Me,e,xo,{action:"read_file",fields:{path:Je}}))??(xo==="deny"?Ano(uo,tt,"deny"):null)??IIt(uo,xo,Cno(MIt({url:e,prompt:o}),[z(Me),U(Me)]))??null},st=(xo)=>{let Fo=`${z(Me)} was not fetched: reading this artifact is blocked by your ${te(xo.ruleValue.toolName)} deny rule (${te(xn(xo.ruleValue))}).`;return{data:{bytes:Buffer.byteLength(Fo),code:0,codeText:"Not Fetched",result:Fo,durationMs:Date.now()-g,url:e}}},kt=Ze("deny",{prompt:o});if(kt!==null)return st(kt);let[{readActionAsksForeignRead:bt,readArtifactForModel:Dt,webFetchFileLane:Wt},{othersArtifactReadConsentSurface:rn},{artifactFetchConsumesNotice:Pt}]=await Promise.all([import("