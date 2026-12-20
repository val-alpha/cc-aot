// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-45m6623j.js
// Offset: 199142045
// Region: 199142075 to 199142999

";function lY(e){let s=fS(),o=!!e.isAutoModeAvailable&&s;if(!o)t(`[auto-mode] canCycleToAuto=false: ctx.isAutoModeAvailable=${e.isAutoModeAvailable} isAutoModeGateEnabled=${s} reason=${aD()}`);return o}function c1o(e){return!!e.isBypassPermissionsModeAvailable&&!Kx()}function Avt(e){if(cd())return e.mode==="auto"||lY(e)?"auto":e.mode;switch(e.mode){case"default":return"acceptEdits";case"acceptEdits":return"plan";case"plan":if(c1o(e))return"bypassPermissions";if(lY(e))return"auto";return"default";case"bypassPermissions":if(lY(e))return"auto";return"default";case"dontAsk":return"default";default:return"default"}}function una(e,s){let o=Avt(e);return{nextMode:o,context:QB(e.mode,o,e,s)}}
export{lY,c1o,Avt,una};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{xe}from"