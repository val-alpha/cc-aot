// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-39tq8xqs.js
// Offset: 221340567
// Region: 221340597 to 221342394

"),ut=Dt(Be)!==null,st=Je().remoteControlSpawnMode,pn=wo(n,u),yt=ze()||ut,$t=!yt&&(Me==="worktree"||st==="worktree"||st!==void 0&&!be&&Me!=="single-session")&&await pn(),vt=yt||$t===!0;if(st==="worktree"&&!vt)console.error("Warning: Saved spawn mode is worktree but this directory is not a git repository. Falling back to same-dir."),st=void 0,await Ze((s)=>{if(s.remoteControlSpawnMode===void 0||$t===void 0)return s;return{...s,remoteControlSpawnMode:void 0}},n);if(!st&&vt&&Me===void 0&&!be&&process.stdin.isTTY){console.log(`
Remote Control lets you start new sessions in this project from claude.ai/code or the Claude mobile app. Learn more: https://code.claude.com/docs/en/remote-control

Spawn mode for this project:
`+`  [1] same-dir \u2014 sessions share the current directory (default)
`+`  [2] worktree \u2014 each session gets an isolated git worktree

`+`You can change this later, or set it with --spawn=same-dir or --spawn=worktree.
`);let s=await co("Choose [1/2] (default: 1): ");if(s===void 0)return uo("Choose [1/2] (default: 1):","You can run `claude remote-control` and choose, or pass --spawn=same-dir or --spawn=worktree.");let R=s.trim()==="2"?"worktree":"same-dir";st=R,l("tengu_bridge_spawn_mode_chosen",{spawn_mode:p(R)}),await Ze((x)=>{if(x.remoteControlSpawnMode===R)return x;return{...x,remoteControlSpawnMode:R}},n)}let Ot,gt;if(be)gt="single-session",Ot="resume";else if(Me!==void 0)gt=Me,Ot="flag";else if(st!==void 0)gt=st,Ot="saved";else gt="same-dir",Ot="gate_default";if(Ot==="saved"&&vt)console.log(`Spawn mode: ${gt} (saved for this folder${process.stdin.isTTY===!0?"; press w to change":""})`);let jt=gt==="single-session"?1:Oe??U$s,gn=U??!0,Rt,an=0,Jt,Ht,Re,xe,Ee,de,Tt=[],Gt,wn,Qt,ot=!1,lr=!1,Wt,Zt=!1,{getOrCreateRemoteControlMachineId:Yn}=await import("