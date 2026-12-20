// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-zc52keft.js
// Offset: 250446816
// Region: 250446846 to 250448053

";import{lstat as E,readdir as O,unlink as x}from"fs/promises";import{posix as p}from"path";var a=/^prompt-[A-Za-z0-9._-]{1,200}-[0-9a-f]{8}\.txt$/,y=1000,h=f(()=>Le({session_folder:gIe(),keep:P(n().regex(a)).max(y)})),A=f(()=>u({status:B(["ok","sad","nothing_done"]),counts:Te(n(),T()).optional()}));async function L(m,c){let{session_folder:_,keep:d}=h().parse(m),l=new Set(d),t={removed_count:0,kept_count:0,failed_count:0},r;try{r=await jVe(p.join(Xfe,_),{asWritten:!0})}catch(e){return k(e)==="ENOENT"?{summary:"nothing_done",output:{status:"nothing_done"}}:{summary:"sad",output:{status:"sad"}}}await using i=r;for(let e of await O(i.path)){if(c.throwIfAborted(),!a.test(e))continue;if(l.has(e)){t.kept_count++;continue}try{let o=p.join(i.path,e);if(!(await E(o)).isFile()){t.failed_count++;continue}await x(o),t.removed_count++}catch(o){if(k(o)!=="ENOENT")t.failed_count++}}let s=t.failed_count>0?"sad":"ok";return{summary:s,output:{status:s,counts:t}}}export{L as removePromptFilesExceptHere};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{oe}from"