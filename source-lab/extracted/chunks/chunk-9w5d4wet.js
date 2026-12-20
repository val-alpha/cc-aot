// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-9w5d4wet.js
// Offset: 194142350
// Region: 194142380 to 194143150

")]),$o=St(),We=Vo(z.host);if(Be!==void 0&&We?.backOpensAgents!==!1)return await Be.run();let qo=!1;try{if(Be===void 0&&wo===null)await HCi(Z,cs);await Wo(B,ge,z,{initialStateOverride:be,autoConnectIdeFlag:et,disableSlashCommands:I,storageV5:U,credentials:Z,fleetNudgeStore:Nt($o,U),...We,startedHere:Be&&{...Be,run:async()=>{try{await Be.run()}catch(bo){throw qo=!0,bo}}}})}catch(bo){if(qo)throw bo;if(!$t())return await _e(B,`Couldn't attach to cloud session: ${d(bo)}`,()=>br(1),p2n()&&wo||void 0);t(`Couldn't attach to cloud session, while shutting down: ${d(bo)}`,{level:"error"})}if($t())return Cl();if(We?.backOpensAgents===!1)return await br(0);let[{mountFleetViewWithComposerBack:X},{applyFleetViewHostWindowsEnv:Go},{createRoot:_t}]=await Promise.all([import("