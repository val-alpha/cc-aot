// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-0dadkkne.js
// Offset: 189236243
// Region: 189236273 to 189236726

")};var W9n={isEnabled:()=>!1,isHidden:!0,name:"stub"};function G9n(){return Gt()?"Detach from this background session (it keeps running)":"Exit the CLI"}var kTs={type:"local-jsx",name:"exit",aliases:["quit"],get description(){return G9n()},immediate:!0,requires:{ink:!0},terminalOriented:!0,fleetHostCall:async({exit:e})=>e()},q9n={type:"local",name:"exit",terminalOriented:!0,supportsNonInteractive:!0,get description(){return G9n()},load:()=>import("