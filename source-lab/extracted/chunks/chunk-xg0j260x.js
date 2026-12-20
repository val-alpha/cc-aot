// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-xg0j260x.js
// Offset: 208472400
// Region: 208472430 to 208472708

";async function qRr(s,i){using a=new DisposableStack;let t=new Map;for(let e of i){if(e.type!=="http"&&e.type!=="sse")continue;let r=Ef(s,e);if(!t.has(r))t.set(r,e),a.use(JZl(r))}if(await DV()===Di)return{cleared:!1,reason:"credential_store_failed"};let c=import.meta.require("