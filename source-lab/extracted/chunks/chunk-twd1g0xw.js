// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-twd1g0xw.js
// Offset: 221338714
// Region: 221338744 to 221339693

");if(!Se().remoteDialogSeen){let s=cBn()?`Open the Code tab in the Claude mobile app, visit claude.ai/code in a browser,
or ask Claude to work in this folder from one of your projects on claude.ai.`:"Open the Code tab in the Claude mobile app, or visit claude.ai/code in a browser.";console.log(`
Take this session with you and pick up right where you left off on any device.
${s}

The session keeps running on this machine. Use your other devices as a remote
control. Press Ctrl+C to stop.
`);let R=await co("Enable Remote Control? (y/n) ");if(R===void 0){let x=process.stdin.isTTY?"":" at a terminal";return uo("Enable Remote Control?",`Run \`claude remote-control\`${x} and answer y once; it won't ask again.`)}if(R.toLowerCase()!=="y"&&R.toLowerCase()!=="yes")process.exit(0);await ue((x)=>{if(x.remoteDialogSeen)return x;return{...x,remoteDialogSeen:!0}},n)}if($e){let{readBridgePointerAcrossWorktrees:s,BRIDGE_POINTER_TTL_MS:R}=await import("