// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-pra1vj0a.js
// Offset: 180888881
// Region: 180888911 to 180890820

";function W0e(){return gg()&&bw()===void 0&&!iC()&&!r.CLAUDE_CODE_SYNC_SESSION_REFS}function DWa(){if(bw()!==void 0||TOe()||Ffe()||!Rn())return[];try{return jue()?.map((n)=>n.toLowerCase())??(M2().length>0?[]:void 0)}catch{return[]}}function Ytt(){let e=DWa();if(e!==void 0&&new Set(e).size<2)return e.slice(0,1);let n=qwn();return n===void 0||e?.includes(n)===!1?[]:[n]}var i=()=>jst().some((e)=>e.syncClaudeAiPlugins===!1);function s(e){let n=aP("allow_account_plugins_sync");return n==="unregistered"?e:n==="org_denied"||n==="latched"&&k9e()}function yYe({whenUnreadable:e=!0}={}){return[i,s].some((n)=>{try{return n(e)}catch(o){return t(`plugin sync deny not read: ${d(o)}`,{level:"error"}),e}})}var LBn=(e)=>(sT(e.source,e.installationPreference)||e.requiredByOrganization===!0&&e.modulePath!==void 0)&&!jnt(e.path,!0);function Khe(e,n){let o=J().deliveredCopyProofs.get(Lt(e));return o!==void 0&&(n===void 0||n===o.path)&&Ytt().includes(o.organization)}export{W0e,DWa,Ytt,yYe,LBn,Khe};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function _ot(n,e,i){if(typeof i!=="function")return;Object.defineProperty(n,e,{get:i,enumerable:!0,configurable:!0})}function Ips(n,e,i){if(typeof i!=="function")return;Object.defineProperty(n,e,{get:i,enumerable:!0,configurable:!0})}function Mps(n,e){if(e===void 0||n.isHidden)return;Object.defineProperty(n,"isHidden",{get:e,enumerable:!0,configurable:!0})}function Dps(n,e){if(typeof e!=="function")return;Object.defineProperty(n,"policyGate",{get:e,enumerable:!0,configurable:!0})}
export{_ot,Ips,Mps,Dps};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{dE,joc,v2e}from"