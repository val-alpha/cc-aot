// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-1p24yqrh.js
// Offset: 249389456
// Region: 249389486 to 249392290

";var Kji="RunWorkflowScript",Vji=4194304,vRl=4096,qji=600000,TRl=f(()=>Le({run:C5(),start:Le({script:n(),args:ce().optional(),total:T().nullable(),spent:T()}).optional(),after:da().nonnegative().optional(),answers:P(Le({id:da().positive(),spent:T(),json:n().optional(),text:n().optional()})).optional(),stop:x(!0).optional()})),z=f(()=>u({rows:P(n()).optional(),gone:x(!0).optional()}));var ARl="ReadFileForRemote",wFt=4194304,R=3000000,S=f(()=>oCi().pick({max_bytes:!0,encoding:!0,anchor:!0,offset:!0}).extend({path:n().max(pde)})),h=f(()=>S().extend({permission_context:l4()}).strict()),K=f(()=>u({file:qYd().pick({truncated:!0,encoding:!0,lossy:!0,anchor:!0,offset:!0,read_bytes:!0,total_bytes:!0}).extend({contents:n().refine(d),etag:n().max(64).optional()}).optional(),error_code:x("stale_root_id").optional().catch(void 0)}));async function CRl(t,c,r){if(Oe(t)&&xK(t.permission_context))throw Error("permission_context is too large");let{permission_context:p,path:l,max_bytes:o,...a}=h().parse(t),i=r.launchPermissionContext&&Jbt(r.launchPermissionContext),s,e=i&&await vvt(l,o&&Math.min(o,R),{...yK(p,i,bi(r.session).originalCwd),...i.blockReadsOutsideWorkingDirectories&&{blockReadsOutsideWorkingDirectories:!0}},{...a,telemetrySource:"headless_stream",goesToTheCloud:!0}).catch((m)=>{if(m instanceof $R&&m.errorCode==="stale_root_id")s=m.errorCode;return});if(e&&!d(e.contents))throw Error("the file is too large to send back as text");return{summary:e?`${e.contents.length} characters`:"read denied",output:{file:e,...s&&{error_code:s}}}}function Jbt(t){let c=[...NT()],r=zGe("policySettings"),p=[fe("policySettings")];for(let[o,a]of[["userSettings","userSettings"],["projectSettings","projectSettings"],["localSettings","localSettings"],["localSettings","legacyLocal"]]){let i=a==="legacyLocal"?Zg():pn(a),s=XTr(a),e=s!==void 0?s:i===void 0?null:kM(i);if(e!==null)c.push(...e.errors),r.push(...aZ(e.settings,o)),p.push(e.settings)}if(hAn(vEt(c).slice(0,10)),rEn())return;let l=sW(t,r.filter((o)=>o.ruleBehavior!=="allow"),{announce:!1});return Xo(l,Vg)||Ci(l,Vg)?void 0:{...l,blockReadsOutsideWorkingDirectories:sg().repoReadBlockSeen||p.some((o)=>o?.permissions?.blockReadsOutsideWorkingDirectories)}}function d(t){return t.length<=wFt&&Buffer.byteLength(_(t))<=wFt}
export{Kji,Vji,vRl,qji,TRl,ARl,wFt,CRl,Jbt};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
class AFt extends Error{meta;constructor(r,e){super(r);this.meta=e}}
export{AFt};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{oe}from"