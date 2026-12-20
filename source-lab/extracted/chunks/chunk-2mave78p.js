// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-2mave78p.js
// Offset: 202143943
// Region: 202143973 to 202144690

";var o="tengu_toasty_zephyr";function Akt(){if(Ee()!=="firstParty"||pt()||HT()||!ig()||ll().source!=="claude.ai"||!hf()||!Lxi())return null;let e=gn(),n=at(e?.accountUuid),t=at(e?.organizationUuid);return n===null||t===null?null:{key:`${n}/${t}`,accountUuid:n,organizationUuid:t}}function RLo(){return ll().source==="claude.ai"&&!pt()&&!HT()&&!Lxi()&&wn().PRIVACY_CONSENTS_SCOPE_REGISTERED}function SVe(){if(!S(o,!1))return"accountSettings";return Akt()===null?"claudeAi":"consentService"}
export{Akt,RLo,SVe};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{t}from"