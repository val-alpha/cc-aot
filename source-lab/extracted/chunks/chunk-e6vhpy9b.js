// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-e6vhpy9b.js
// Offset: 227784811
// Region: 227784841 to 227785524

";var Mzs="What should the message say?";function Dzs(e){return e.creates?`Sent as you to a new Claude Project, \u201C${e.projectName}\u201D, after you confirm it.`:`Sent as you to ${e.projectName}, after you confirm it.`}var o=f(()=>u({projectName:n(),creates:M()})),t=f(()=>Ko("choice",[u({choice:x("send"),message:n()}),u({choice:x("cancel")})])),bea=Ks({kind:"continue_in_projects_compose",payload:o,result:t,default:{choice:"cancel"},hideWhile:[]});
export{Mzs,Dzs,bea};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{hqe}from"