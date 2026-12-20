// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-qb7m4xtd.js
// Offset: 188826567
// Region: 188826597 to 188827228

")},yje=Gps;function sft(){return S("tengu_maple_sundial",!1)}function F2n(e,o,s){return{type:"local-jsx",name:e,description:`${o} moved to /config`,isHidden:!0,isEnabled:()=>sft(),immediate:(g,h)=>h==="fullscreen",requires:{ink:!0,...s}}}var sEt=F2n("vim","Editor mode"),H2n=F2n("output-style","Output style",{workspace:!0});function B2n(){return!1}var iEt={type:"local",name:"output-style",supportsNonInteractive:!0,thinClientDispatch:"post-text",description:"List output styles or switch to one",argumentHint:"[style]",answersHelp:!0,isEnabled:()=>pe()||!sft()||B2n(),get isHidden(){return!pe()&&sft()&&!B2n()},load:()=>import("