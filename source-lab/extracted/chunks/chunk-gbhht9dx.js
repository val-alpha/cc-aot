// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-gbhht9dx.js
// Offset: 199785617
// Region: 199785647 to 199786782

"),s=e?await r():o(a(),{requireStarted:!1});return s.confined&&!S()?{confined:!1,reason:"sandbox_unsupported"}:s}catch(o){return t(`unattended-serving consent: command sandbox could not be asked, taken as not confining (${d(o)})`,{level:"warn"}),{confined:!1,reason:"sandbox_failed_to_start"}}}function W(){return i().view?.hostAllows===!0}function rda(){let e=i();return!e.staleUnresolved&&e.view?.grantOutsideSandbox===!0}function N(e,o){return o&&e.view!==void 0&&e.view.choice==="unset"&&!e.view.unreadable}function Jen(){try{let e=i();return!_9()&&!e.staleUnresolved&&N(e,e.view?.hostAllows===!0)}catch{return!1}}function noo(e){try{let o=n6s(),r=i();return _9()||r.staleUnresolved||!o&&!N(r,e??W())}catch(o){return t(`unattended-serving consent: read failed, call treated as unconsented (${d(o)})`,{level:"warn"}),!0}}
export{e6s,E7l,gWr,_Wr,dTt,eoo,t6s,yWr,YGo,Vqe,qqe,QMe,oPn,too,n6s,_9,o6s,XGo,r6s,oda,s6s,rda,Jen,noo};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Il}from"