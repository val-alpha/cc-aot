// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-wqgn9pht.js
// Offset: 248351755
// Region: 248351785 to 248352583

")).withEditResult(B,M):B,U=Te}if(P===void 0)P={content:[{type:"text",text:_(M.data)}]};if(le.length>0){let f=Qkn(le),V=P.content.at(-1);if(n&&V?.type==="text")V.text+=`
${f}`;else P.content.push({type:"text",text:f})}if(!be)if(U)a(HDn(R.name),"result_too_large");else c(HDn(R.name));return await O(P)}catch(e){let u=(e instanceof Error?WJo(e):[String(e)]).filter(Boolean).join(`
`).trim()||"Error";if(fCt(e))t(`MCP server tool call '${o}' aborted`);else{let{code:v,isSad:M}=Rlo(e);if(M){if(t(`MCP server tool call '${o}' failed: ${u}`,{level:"error"}),!be)a(HDn(R.name),v)}else{let P=L(e);i("telemetryMessage"in P?P:Xe(P,`mcp server tool '${R.name}' threw`)),m(HDn(R.name),v)}}if(n&&e instanceof NA&&e.code===127&&s.pluginsSync.daemonStart!==null){let{startHeldPluginsSync:v}=import.meta.require("