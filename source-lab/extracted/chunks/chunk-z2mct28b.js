// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-z2mct28b.js
// Offset: 230439581
// Region: 230439611 to 230440471

";import{dirname as v,join as a}from"path";import{realpath as f}from"fs";import{promisify as m}from"util";var h=m(f.native);function c(e){return/^[A-Za-z0-9_-]{1,128}$/.test(e)?e:Aj(e)||"empty-id"}async function d(e,t,{isRootResolved:n=!1}={}){return n?sn(e):jT(e,zM(t))}async function Bql(e,t,n,i){return a(SI(await d(e,n,i)),T2s(t))}async function jql(e,t,n,i){let o=await d(e,n,i),p=a(SI(o),T2s(t)),r=hO(o),s=n===void 0?void 0:Yta(r,t);return{path:p,projectKey:r,v5:n===void 0||s===void 0?void 0:{backend:n,key:s}}}function Yta(e,t){let n=ft.dirSyncRecord(e,c(t));return WE(n)===void 0?n:void 0}function T2s(e){return`${c(e)}${ESi}`}
export{Bql,jql,Yta,T2s};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import"