// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-v7ckaacg.js
// Offset: 204487770
// Region: 204487800 to 204488720

");using m=s((H)=>{jd(H)});bme();let w=await a(r,m);return is(w?0:1)}if(L&&S)process.stderr.write(hc(`--console and --claudeai can't be used together.
`,"Error: ")),process.exit(1);if(E){if(N)process.stderr.write(hc(`--gateway-json can't be used with --console, --claudeai, --sso, or --email.
`,"Error: ")),process.exit(1);{let n=yLt(GPe(),void 0);if(n!==void 0){if(process.stdin.isTTY)process.stderr.write(`This command is run by the VS Code extension, not by hand. To sign in from a terminal, run /login in Claude Code.
`),process.exit(1);if(wW())process.stderr.write(`Cloud gateway sign-in needs a person to answer its questions, so it cannot run inside a Claude Code session. Sign in from the Claude Code panel in VS Code, or run /login in Claude Code.
`),process.exit(1);let u=new AbortController;process.on("SIGTERM",()=>u.abort()),process.on("SIGINT",()=>u.abort()),bme();let{runGatewayJsonLogin:r}=await import("