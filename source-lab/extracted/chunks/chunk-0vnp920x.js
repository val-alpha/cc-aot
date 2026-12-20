// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-0vnp920x.js
// Offset: 199183773
// Region: 199183803 to 199185525

";function xMr(){let e=JUn();if(e==="essential_traffic"&&UWa()){let a=JUn({skipEssentialTrafficGate:!0});return n(a)}return n(e)}function _3i(e){return e.source==="fallback"&&e.credential!==void 0&&l(e.credential)}function s(e){return e!==null&&l(gWe(e))}function l(e){switch(e){case"oauth":return!1;case"api_key":case"profile":case"federation":return!0}}function n(e){switch(e){case"env_off":case"bare":case"essential_traffic":case"unix_socket":case"policy":return e;case"not_first_party":return i();case"not_claude_ai_auth":case"api_key_helper":return On("allow_model_catalog")?null:"policy";case"no_org":case"no_account":return"served_applies";case null:if(s(XY()))return dX()?.source==="served"?"served_applies":null;return"served_applies"}}function i(){if(gAn())return null;let e=Ee();if(e==="gateway")return"cloud_gateway";let a=MD(e),o=!a&&Rn(),t=a?"platform_flag_off":o&&!UWa()?"gateway_flag_off":null;if(t!==null&&pss("published")==="off")return t;if((a||o)&&!nel())return"release_off";if(Whn(e)&&!f(e))return"release_off";return null}function f(e){return N8d().includes(e)||xe(r.CLAUDE_CODE_MODEL_CATALOG)}function gAn(){return Cvo()&&XHd()}function y3i(e){return e==="cloud_gateway"||e==="release_off"||e==="gateway_flag_off"||e==="platform_flag_off"}function LFo(){return xMr()===null}function PMr(){return Cs()&&!K()&&pss("published")!=="off"}function OMr(){return(Rn()||MD())&&!gAn()?pss("published"):"primary"}function HFo(){if(!LFo())return"off";return OMr()}
export{xMr,_3i,gAn,y3i,LFo,PMr,OMr,HFo};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{p}from"