// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-d1te6j94.js
// Offset: 190820613
// Region: 190820643 to 190821330

")]),y=mI(e,gQ(e)),E=new s({name:e,version:`plugin-tools-${o}`},{capabilities:{tools:{}},instructions:`Tools registered by the ${e} plugin through $.tool.register.`,jsonSchemaValidator:{getValidator(){throw Error("the plugin tool server elicits nothing")}}});return E.setRequestHandler(h,()=>({tools:$nt(e).map((R)=>({name:R.name,description:R.description,inputSchema:{...R.inputSchema,type:"object"},...QMo(R)}))})),E.setRequestHandler(g,(R)=>({isError:!0,content:[{type:"text",text:`${e} registered the tool ${R.params.name} but no hook answered this call: add on("tool.run", { tool: "${b0e(y,R.params.name)}" }, ($, e) => ({ result: ... })) to the plugin.`}]})),E}var CCi=()=>import("