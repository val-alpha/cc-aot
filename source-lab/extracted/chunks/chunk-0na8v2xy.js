// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-0na8v2xy.js
// Offset: 194414484
// Region: 194414514 to 194415375

";import{unlinkSync as s}from"fs";import{mkdir as c}from"fs/promises";import{join as i}from"path";function AGa(){return i(X6d(),"claude","locks")}function dVt(){return!Bs(void 0)}async function jis(){let r=vue(process.execPath);if(r===void 0||!dVt())return;try{let o=AGa(),e=i(o,`${r}@${process.pid}.lock`),n={pid:process.pid,version:r,execPath:process.execPath,acquiredAt:Date.now()};await c(o,{recursive:!0}),await po(e,_(n,null,2)),process.on("exit",()=>{try{s(e)}catch{}})}catch(o){t(`Could not write this process's version lock, so a later update may delete the app bundle it runs from: ${d(o)}`,{level:"warn"})}}
export{AGa,dVt,jis};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Dr,S,Ye,ye,wc,t_e}from"