// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-r0xj9r93.js
// Offset: 199138625
// Region: 199138655 to 199140033

")}var Oa="Verify that a code change actually does what it's supposed to by exercising it end-to-end and observing behavior \u2014 drive the affected flow, not just tests or typecheck. Run before committing nontrivial changes; bootstraps this repo's project verify skill if none exists yet. Don't invoke it on a diff that only touches tests, docs, or other code with no runtime surface to drive (a change to product source always has one) \u2014 there's nothing to observe.";function Wn(){let e=$o(zNr);Xu({name:eot,description:Oa,menuDescription:"Try your change and report if it works",userInvocable:!0,disableModelInvocation:()=>!Vxi(),files:async()=>({...await Gn().then((o)=>o.SKILL_FILES),...(await e())?.files}),async getPromptForCommand(o,n,s){let{SKILL_MD:h}=await Gn(),u=[Ld(h).content.trimStart()],f=await e();if(f&&s)u.push(f.note);if(o)u.push(`## User Request

${o}`);return[{type:"text",text:u.join(`

`)}]}})}function cvt(){let e=Qn();if(e.bundledSkillsInitialized)return;if(e.bundledSkillsInitialized=!0,r.CLAUDE_CODE_ENTRYPOINT==="local-agent"){if(St({hubMode:!1,designSync:!1}),vN())Ze(),et(),rzs(),szs(),Qe();return}if(St({hubMode:!0,designSync:!0}),rzs(),(PB()||tf())&&!Ng())szs();if(gn(),on(),Ze(),et(),KZi(),Qe(),Hn(),En(),Wn(),ln(),xn(),$n(),On(),Ko(),Xo(),Dn(),Nn(),!r.CLAUDE_CODE_REMOTE&&NJe()&&DUr()){let{registerShipLocalSkill:y}=import.meta.require("