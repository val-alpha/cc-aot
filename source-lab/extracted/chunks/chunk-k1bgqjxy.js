// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-k1bgqjxy.js
// Offset: 199771660
// Region: 199771690 to 199772253

")]);try{f()}catch(u){E(u),await m("temp_dir_unusable"),p(R(u))}d().catch((u)=>{c(`[remote-control] GrowthBook init failed (${u instanceof Error?u.name:typeof u}); feature gates keep serving the disk cache`,{level:"error"})});let y=await i(r);if(n(),y)await g("remote_control_entry","trusted_device_unenrolled"),await Promise.race([Promise.all([l(),a()]),s(500,void 0,{unref:!0})]).catch(()=>{}),p(`Error: ${y}`);await w(o,t,r)}async function B(e,o,t){let r=await b(),i=await _(r,t),[{holdsInlinePluginsBeyond:n},{pluginDirsFromEnv:l}]=await Promise.all([import("