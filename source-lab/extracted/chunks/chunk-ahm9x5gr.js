// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-ahm9x5gr.js
// Offset: 217880550
// Region: 217880580 to 217881839

";function Eki(){if(!n())return!1;if(!Ot()||!u()||s())return!1;return On("allow_claude_code_web")&&(Boolean(r.CLAUDE_CODE_HARBOR_KITE_CLOUD)||t()&&S("tengu_tidy_starfish",!1))}function e3a(){return On("allow_remote_control")&&cGn()===void 0&&t()&&S("tengu_nifty_fog",!1)&&!t3a()}var l=new Set(["cli","claude-desktop","claude-vscode"]);function t(){return!Id()&&l.has(rs())&&!au()&&!r.CLAUDE_CODE_REMOTE&&C6t()===void 0&&!YE()&&(V8e()!==null||!rfe()&&Hxi(NKe))}function n(){return Yl()&&Ee()==="firstParty"&&!pt()&&On("allow_remote_sessions")}function s(){return kke()!==void 0&&!Rgn()&&S("tengu_rosy_rocket",!0)}function vki(){return s()&&LKe()&&yP()&&!ve()&&!CZ(Yh())&&n()}function SDc(e,i){if(!vki())return"";let o=i?.();return`
Your user's sessions outside this machine are not searched by name here. If '${e}' is one of them, nothing was sent to it.${o===void 0?"":` ${o} can message one by its session id.`}`}function u(){return Boolean(r.CLAUDE_CODE_ORGANIZATION_UUID)||Boolean(gn()?.organizationUuid)||hf()}
export{Eki,e3a,vki,SDc};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Eki,e3a,vki,SDc}from"