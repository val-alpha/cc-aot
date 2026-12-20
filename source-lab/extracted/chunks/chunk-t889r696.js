// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-t889r696.js
// Offset: 188864756
// Region: 188864786 to 188865411

")},SEt=wms;function bms(){if(cd())return!1;return!0}var Tms={type:"local-jsx",name:"resume",get description(){return"Resume a previous session"},aliases:["continue"],get argumentHint(){return"[session ID or search term]"},isEnabled:bms,...{},get isHidden(){if(!Wn())return!1;let e=sr();if(!Ta(this)||e?.sessionId===void 0||e.viewerOnly)return!0;return!1}},K6o=Tms;function mYn(){let e=sr();return e?.sessionId!==void 0&&!e.viewerOnly}var Rms={type:"local",name:e$n,description:"Send a message from this session to a Claude Project",argumentHint:'["project name" or id] [message]',getArgumentCompletions:(e,o)=>mYn()?import("