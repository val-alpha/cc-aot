// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-s1906kv2.js
// Offset: 250492755
// Region: 250492785 to 250493439

"),p=o(a);if(p!==null)m.push(i(p),r(p))}let s=sW(l,zGe("policySettings").filter((r)=>r.ruleBehavior!=="allow"),{announce:!1});return["deny","ask"].find((r)=>{let i=gV(s,mw,r);return(r==="deny"?Xo:Ci)(s,mw)!==null||m.some((o)=>Nnt(i,`domain:${URL.parse(o)?.hostname}`))||[...i.keys()].some((o)=>["prompt","offset"].includes(bne(o)?.key??""))})}function c(a){return{summary:"failed",output:{type:"failed",message:oe(a,C)}}}export{Z as fetchWebPage};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{oe}from"