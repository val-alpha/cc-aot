// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-k6qet6c2.js
// Offset: 202665645
// Region: 202665675 to 202666394

";function t(){return process.stdout.isTTY===!0&&process.stderr.isTTY===!0}function e(r,n,i){return i===void 0||t()&&(i===""||!qm())?`${r} ${n}`:i+n}function NM(r,n){return e(We.tick,r,n)}function hc(r,n){return e(We.cross,r,n)}function a_(r,n){return e(We.warning,r,n)}function sQn(r){return`${t()?We.circle:We.cross} ${r}`}function r9(r){return`  ${t()?cLt:We.pointer} ${r}`}function oY(r,n){return NM(t()?r.replace(/^Successfully (\p{Ll})/u,(i,s)=>s.toUpperCase()):r,n)}
export{NM,hc,a_,sQn,r9,oY};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{n,x,xm,P,u,zn}from"