// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-9zy7jqa4.js
// Offset: 213011587
// Region: 213011617 to 213012469

";function jZt(e){return e.shouldQuery===!1&&e.queryHeldForNextTurn!==!0||jw(e)||e.pollEmptyDispatch===!0||e.passive===!0||e.waitsOutStop===!0}function s4l(e){return e.inboundOrigin===$ue&&e.isMeta===!0&&e.shouldQuery===!1&&e.queryHeldForNextTurn!==!0&&!Ig(e.value)}function i4l(e){return e.every((t)=>(t.type!=="assistant"||Rh(t))&&(t.type!=="user"||t.queueTranscriptOnly===!0))}function dAe(e){return e.mode==="prompt"&&e.isMeta!==!0&&!jZt(e)&&Oc(e.origin)}function dBt(e){return jw(e)&&e.pollEvent!==void 0&&!hue(e.pollEvent.kind)}function G2s(e){return dBt(e)&&e.pollEvent?.provenance?.authority==="human-principal"}
export{jZt,s4l,i4l,dAe,dBt,G2s};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import"