// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-7d1nmhfn.js
// Offset: 204488720
// Region: 204488750 to 204489215

"),s=await r({gateway:n,stdin:process.stdin,write:(a)=>Cu(a+`
`),signal:u.signal,credentials:b});return is(s?0:1)}}process.stderr.write(`Cloud gateway sign-in isn't available with this machine's settings. If your organization manages this machine's settings, a gateway in your own settings file isn't used.
`),process.exit(1)}let x=qv();if(x==="gateway"){if(wde(),process.stdin.isTTY&&process.stdout.isTTY&&!N){let[{Login:n},{AppRoot:u}]=await Promise.all([import("