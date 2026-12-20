// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-dhp0r348.js
// Offset: 201851073
// Region: 201851103 to 201853070

";function tVi(e){if(e>=70)return"horizontal";return"compact"}function ZFt(e,o){if(se(e)<=o)return e;let t="/",s="\u2026",n=1,i=1,a=e.split(t),l=a[0]||"",c=a.at(-1)||"",m=se(l),d=se(c);if(a.length===1)return Nt(e,o);if(l===""&&n+i+d>=o)return`${t}${Nt(c,Math.max(1,o-i))}`;if(l!==""&&n*2+i+d>=o)return`${s}${t}${Nt(c,Math.max(1,o-n-i))}`;if(a.length===2){let u=o-n-i-d;return`${v2(l,u)}${s}${t}${c}`}let p=o-m-d-n-2*i;if(p<=0){let u=Math.max(0,o-d-n-2*i);return`${v2(l,u)}${t}${s}${t}${c}`}let g=[];for(let u=a.length-2;u>0;u--){let f=a[u];if(f&&se(f)+i<=p)g.unshift(f),p-=se(f)+i;else break}if(g.length===0)return`${l}${t}${s}${t}${c}`;return`${l}${t}${s}${t}${g.join(t)}${t}${c}`}function QXt(){let e=r.DEMO_VERSION??`${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.1.337",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2026-12-04T04:46:11Z",GIT_SHA:"880a43ce831a9c306f0191847d8afc895dd017e8",HOOKS_WORKER_URL:"/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",DD_SOURCEMAP_GROUP:"default"}.VERSION}${Sve()}${Wn()?` (${wAs})`:""}`,o=Dkr(),t=r.DEMO_VERSION?"/code/claude":Wn()&&(zt("tengu_violin_wood",!1)||zt(VBa,!1))?bs(we()):Vr(ue()),s=r.CLAUDE_CODE_HIDE_CWD?"":o?`${t} in ${o.replace(/^https?:\/\//,"")}`:t,n=Ee(),i=n!=="firstParty"?ID[n]:Ot()?Bxi():"API Usage Billing",a=Ct().agent;return{version:e,cwd:s,billingType:i,agentName:a}}function nVi(e,o,t,s){if(se(s)+3+se(o)>t)return{shouldSplit:!0,truncatedModel:Gi(e,t),truncatedBilling:Gi(o,t)};return{shouldSplit:!1,truncatedModel:Gi(e,Math.max(t-se(o)-3,10)),truncatedBilling:o}}
export{tVi,ZFt,QXt,nVi};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{p}from"