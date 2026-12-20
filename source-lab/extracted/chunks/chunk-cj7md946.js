// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-cj7md946.js
// Offset: 200243366
// Region: 200243396 to 200245337

")]);if(await P(),z())return{summary:"not downloaded (reason code: stored_login_refused)",output:{outcome:"failed",reason:"stored_login_refused"}};let A=new AbortController,g=()=>A.abort();if(o.addEventListener("abort",g,{once:!0}),o.aborted)g();let e=await c(t.keep_existing?l.noTurn:l.startsTurn,0,A,void 0,{fileUuid:t.file_uuid,baseUrl:a===void 0?w()??r.ANTHROPIC_BASE_URL:void 0,modelCopy:!1,forPrefetch:!1,isFetchedAgain:t.again,maxBytes:0,spillTo:()=>h({at:s,release:async()=>{}},b.join(s,m?`${kH}upload`:t.name),292),token:a??_,admitBytes:()=>!0});if(o.removeEventListener("abort",g),"failure"in e)return e.failure==="too_large"?{summary:"not downloaded: over 500 MiB",output:{outcome:"too_large"}}:{summary:`not downloaded (reason code: ${e.failure})`,output:{outcome:"failed",reason:t.again&&y(e)?"gone":e.failure}};if("writeFailed"in e)return{summary:"not placed: a write failed",output:{outcome:"failed",reason:qD(e.writeFailed)?"no_space":"write"}};if("data"in e)return{summary:"not placed: the file is empty",output:{outcome:"failed",reason:"empty"}};try{o.throwIfAborted();let p=await F(e.file.path);if(`${p.dev}:${p.ino}`!==e.file.identity)return{summary:"not placed: the downloaded file was replaced",output:{outcome:"failed",reason:"replaced"}};if(i!==void 0&&i!==e.file.sha256)return{summary:"not placed: the file does not have its digest",output:{outcome:"failed",reason:"digest_mismatch"}};if(!t.keep_existing)await ol(e.file.path,d);else if(!await nQt(e.file.path,d))return{summary:"left the file that was there",output:{outcome:"kept"}};return{summary:`placed ${e.file.size} bytes`,output:{outcome:"placed",...t.again&&{size:e.file.size}}}}finally{await k(e.file.path,{force:!0}).catch(()=>{})}}
export{cCc,rUs};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{ie}from"