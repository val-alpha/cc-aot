// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-sx7za5th.js
// Offset: 218062141
// Region: 218062171 to 218063837

";function g(e,n){let t=Ee()==="firstParty"&&Zi()&&!r.ANTHROPIC_UNIX_SOCKET&&jgr(n);return!Gst().unread&&(e==="gateway_in_use"||e==="machine_priority"&&!t)}async function u(e){let n=await pKi(e);if(!n.ok)return n;let{outcome:t,sentence:s}=await hKi(n.organizationUuid);return{ok:!0,message:s,...g(t,n.organizationUuid)&&{settingsApply:!1}}}function GTc(e){return e&&fr()?_so():void 0}function a(){let e=Ee();return e!=="firstParty"&&e!=="gateway"&&fr()}function zTc(){return a()&&_so()!==void 0&&fB(!0).valid&&(Efe("firstParty")===void 0||l())}async function KTc(e){if(!e||!fr())return!1;return await A2e("firstParty"),await A2e(),l()}async function hGi(e,n,t,s,f=!1){if(!s&&!P8s(e.scopes)){if(!a())return;let d=`The account you chose isn't in an organization that's set up to use Claude through another provider (Amazon Bedrock, Google Vertex AI, Microsoft Foundry or a gateway). Claude Code didn't sign you in. ${O8s()}`;return await QOn(e,{ok:!1,reason:"not_hybrid",message:d}),m("sdk_claude_authenticate","hybrid_sign_in_refused"),{ok:!1,reason:"not_hybrid",message:d}}let o=await u(e);if(!o.ok)return m("sdk_claude_authenticate","hybrid_sign_in_refused"),o;if(c("sdk_claude_authenticate"),f||Kve())return{...o,newProcess:!0};if(!lm()||Zs()!==null)v9(void 0,n,t).catch(i);return o}async function VTc(e){process.stdout.write(`
`);let n=await u(e);if(!n.ok){await Ss(n.message);return}await tE(n.message)}function l(){return a()&&fKi()}
export{GTc,zTc,KTc,hGi,VTc};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import"