// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-rqwjmpjc.js
// Offset: 193851791
// Region: 193851821 to 193853307

";import{lstat as u,readdir as w,rmdir as g,unlink as y}from"fs/promises";import{dirname as h,join as l}from"path";var TKo="images",eha=/^(\d+)\.[a-z]+$/;async function ntd(a,p){let e={removed:0,errors:0},r=ne(),n,i;try{n=await r.realpath(p??gy()),i=await r.readdir(n)}catch{return e}let o=j();for(let t of i){if(!t.isDirectory())continue;let s=l(n,t.name),c;try{c=await r.readdir(s)}catch{continue}for(let m of c){if(!m.isDirectory()||m.name===o||at(m.name)===null)continue;let d=l(s,m.name,TKo);try{let f=await r.lstat(d);if(!f.isDirectory()||f.mtime>=a)continue;if(await I(d,a))e.removed++}catch(f){if(!yn(f))e.errors++}}}return e}async function I(a,p){let e=await ny(a,[a],{leaf:"replace"});try{await e.recheckBeforeWrite();let r=await u(e.ioPath);if(!r.isDirectory()||r.mtime>=p)return!1;let n=l(a,"any"),i=await ny(n,[n],{leaf:"replace"});try{let o=h(i.ioPath);await i.recheckBeforeWrite();for(let t of await w(o)){let s=t.lastIndexOf(".tmp."),c=s===-1?t:t.slice(0,s);if(!eha.test(c)||s!==-1&&!CH(t,c))continue;await i.recheckBeforeWrite(),await y(l(o,t)).catch(()=>{})}}finally{await i.close()}await e.recheckBeforeWrite();try{await g(e.ioPath)}catch(o){let t=k(o);if(t==="ENOTEMPTY"||t==="EEXIST")return!1;throw o}return!0}finally{await e.close()}}
export{TKo,eha,ntd};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{k,yn}from"