// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-23hcwkkt.js
// Offset: 207422261
// Region: 207422291 to 207422863

";function FAn(n){return e().safeParse(n).success}var e=f(()=>u({max_thinking_tokens:T().refine((n)=>Number.isInteger(n)).nullable().optional(),thinking_display:B(L_t).nullable().optional()})),JDr=`set_max_thinking_tokens: max_thinking_tokens must be an integer or null and thinking_display must be ${L_t.map((n)=>`"${n}"`).join(", ")}, or null`;
export{FAn,JDr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{p,me}from"