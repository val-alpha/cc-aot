// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-g4v21a2p.js
// Offset: 203822315
// Region: 203822345 to 203822870

";function u9n({sessionId:s,getAccessToken:i,fetchSession:n,initial:e,createOrigin:a}){if(!wVe())return;let o=!1,r=(t)=>{if(!Array.isArray(t.tags))throw Error("the session came without a readable tag list");return $Od(t,o)};return GOd({...e&&{initial:e.then(r)},read:()=>n(s,{accessToken:i()}).then(r)})}
export{u9n};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{u9n}from"