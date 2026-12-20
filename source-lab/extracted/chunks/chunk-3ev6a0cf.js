// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-3ev6a0cf.js
// Offset: 193685968
// Region: 193685998 to 193688048

";var m=r.TMUX,u=r.TMUX_PANE;function XKr(){return!!m}async function XBe(){return XKr()}function z3s(){return u||null}function K3s(){if(!m)return null;return Be(m,",")||null}async function iso(){return(await vt(gdn,["-V"])).code===0}function out(o=jAe){let{terminalProbes:i}=o;if(i.inITerm2!==null)return i.inITerm2;let l=r.TERM_PROGRAM,s=!!r.ITERM_SESSION_ID,a=r.terminal==="iTerm.app",e=l==="iTerm.app"||s||a;return i.recordInITerm2(e),e}function nga(o=jAe){return o.terminalProbes.it2Command}async function V3s(o=jAe){let i=N9t("SHELL")||"/bin/zsh",l=await vt(i,["-lc",`command -v ${q3s}`],{useCwd:!1,timeout:2000}),s=l.code===0?l.stdout.split(`
`).map((c)=>c.trim()).filter(Boolean).at(-1)??"":"",a=async(c)=>vt(c,["session","list"]),e=s||q3s,n=await a(e);if(s&&n.code!==0&&(n.code===127||/ENOENT/i.test(n.error??"")))e=q3s,n=await a(e);if(n.code!==0)return t(`[isIt2CliAvailable] '${e} session list' failed (code=${n.code}): ${n.stderr||n.error||"no stderr"}. `+(s?"it2 was found on PATH \u2014 check that the iTerm2 Python API is enabled "+"(Preferences > General > Magic > Enable Python API).":"it2 was not found on PATH (including login-shell PATH).")),!1;return o.terminalProbes.recordIt2Command(e),!0}
export{XKr,XBe,z3s,K3s,iso,out,nga,V3s};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function yPn(e){let r=e.match(/^https?:\/\/[^/]+\/[^/]+\/[^/]+\/pull\/(\d+)\/?(?:[?#].*)?$/i);if(r?.[1])return{number:parseInt(r[1],10),forge:"github"};let t=e.match(/^https?:\/\/[^/]+\/[^?#]+\/-\/merge_requests\/(\d+)\/?(?:[?#].*)?$/i);if(t?.[1])return{number:parseInt(t[1],10),forge:"gitlab"};let n=e.match(/^#(\d+)$/);if(n?.[1])return{number:parseInt(n[1],10),forge:null};return null}
export{yPn};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{O}from"