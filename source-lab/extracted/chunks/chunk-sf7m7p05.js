// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-sf7m7p05.js
// Offset: 200100806
// Region: 200100836 to 200102107

";import{statfs as u}from"fs/promises";import{availableParallelism as d,totalmem as p}from"os";var g=["gcloud","aws","az","gh","brew","apt","sqlite3","ffmpeg","rg","jq"],l=2000,f=2n**30n;function wUs(){try{return iAn()&&WIr("basic")!=="off"}catch(t){return i(L(t)),!1}}async function hCc(t){try{if(!wUs())return;let[e,r]=await Promise.all([q5i({includeMcpServers:!1,signal:AbortSignal.timeout(l),alsoLookFor:g,maxTools:Yms}),ie(u(t,{bigint:!0}),l).catch(()=>{return})]);if(e===void 0){m("remote_tools_host_inventory","unsupported_platform");return}let n=r===void 0?-1n:r.bavail*r.bsize;if(!e.complete)a("remote_tools_host_inventory","deadline");else if(n<0n)a("remote_tools_host_inventory","disk_unread");else c("remote_tools_host_inventory");let s={...!e.complete&&{incomplete:!0},cpus:d(),memory_gb:Math.round(p()/Number(f)),...n>=0n&&{disk_free_gb:Math.min(Number(n/f),Xms)}},o=e.profile.tools;while(o.length>0&&_({tools:o,...s}).length>Jms)o=o.slice(0,-1);return{tools:o,...s}}catch(e){i(L(e)),m("remote_tools_host_inventory","error");return}}
export{wUs,hCc};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Dr}from"