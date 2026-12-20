// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-srsfpdm6.js
// Offset: 206513017
// Region: 206513047 to 206514443

";var o="",r="",bro="mcp",Zzr="mcp-display-only";var p=f(()=>u({}).passthrough()),ppa=f(()=>ct([n(),P(u({type:n()}).passthrough()),_x()]).describe("MCP tool execution result"));function c(e){if(!Array.isArray(e)||!e.some(a))return e;return e.map((t)=>a(t)?{...t,source:{...t.source,data:""}}:t)}function i(e){return Array.isArray(e)&&e.some(s)?e.filter((t)=>!s(t)):e}function s(e){return e?.type==="document"&&e.source?.type==="base64"&&e.source.data===""}function a(e){return e?.type==="document"&&e.source?.type==="base64"&&e.source.data!==""}var B2o=Dn({isMcp:!0,registryToolId:ctt,isOpenWorld(){return!1},name:"mcp",uiTableKey:bro,backgrounding:"self",maxResultSizeChars:1e5,async description(){return r},async prompt(){return o},get inputSchema(){return p()},get outputSchema(){return ppa()},create(){return{async call(){return{data:""}},async checkPermissions(){return{behavior:"passthrough",message:"MCPTool requires permission."}}}},renderToolUseMessage(e,{verbose:t}){return nOn(e,{verbose:t})},userFacingName:()=>"mcp",stripForCreation:(e)=>Ded(c(e)),mapToolResultToToolResultBlockParam(e,t){return{tool_use_id:t,type:"tool_result",content:EOn(i(e))}}});
export{bro,Zzr,ppa,B2o};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu}from"