// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-s5hn2hga.js
// Offset: 186549355
// Region: 186549385 to 186550273

");return t(n,"not_available",{})}function ce(n){if(n.orgConnector===void 0)return!1;let{value:e,source:o}=vn(n.orgConnector.flag,!1);return Boolean(e)&&Lf(o)}function Gn(n){return n.wrongArgumentsHoldText===!0&&!q(n)}function q(n){return S(n.flag,!1)}function re(n){let e=vn(n.flag,!1);return e.value&&Lf(e.source)}function Le(n){return q(n)?"flag_not_served":"flag_off_at_fill"}var Jn=1048576,Zn=40,Qn=300000;function bBa(n,e,o){if(typeof e!=="string")return n;let t=BNd(e)?Math.max(n,o):n;if(e.length<=Jn||!aV.some(q))return t;return Math.max(t,Math.min(Qn,Math.ceil(e.length/Zn)))}
export{qMd,YMd,hPt,gPt,Nho,drs,crs,gBa,XMd,ZQo,NMc,Ptt,_Ba,yBa,zln,SBa,Zfi,urs,_Pt,epi,wBa,bBa};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{p}from"