// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-azxyjxd4.js
// Offset: 194229859
// Region: 194229889 to 194230623

";import{execFile as s}from"child_process";import{promisify as l}from"util";var n=!1;function o(){return n}var c=l(s);async function Uyn(i){if(o())return[];let t=M5("git");if(t===null||hOe(t,process.env))return[];try{let{stdout:r}=await c(t,["-c","core.hooksPath=/dev/null","-c","core.fsmonitor=","worktree","list","--porcelain"],{cwd:i,env:{...process.env,...WX},timeout:5000,windowsHide:!0});if(!r)return[];return r.split(`
`).filter((e)=>e.startsWith("worktree ")).map((e)=>sn(e.slice(9)))}catch{return[]}}
export{Uyn};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{vji,Tji}from"