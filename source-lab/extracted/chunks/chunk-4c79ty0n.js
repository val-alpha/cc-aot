// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-4c79ty0n.js
// Offset: 198164582
// Region: 198164612 to 198167160

"),t=[],l=0,a;try{[a]=Object.values(s(e,{head:$Q,filter({name:n,size:c,originalSize:u,compression:m,isIntact:L}){if(!L)throw Error("The list of files cannot be read");if(n.endsWith("/")||g.test(n))return!1;if(t.push(n),!/^(?:[^/]+\/)?SKILL\.md$/.test(n))return!1;return l++,l===1&&Math.max(u,c)<=wk&&(m!==0||c===u)}}))}catch{return}if(t.length>h)return{rule:"too_many_files",why:`it holds ${t.length} files, and a saved skill can hold ${h}`};let r=t.flatMap((n)=>S.exec(n)??[]);if(r[0]!==void 0)return{rule:"path_character",why:`${r.length} of its file ${O(r.length,"paths has","paths have")} a character that a saved skill's paths cannot hold, such as ${_(r[0])}; they can hold letters, digits, spaces, _ . - / ( ) and the comma`};let o=F(t,(n)=>y.test(n));if(o>0)return{rule:"nested_zip",why:`it holds ${o} ${O(o,".zip file")}, and a saved skill can hold none; leave out any that is an earlier package of this skill, and unpack any that the skill needs`};if(t.some((n)=>A.test(n)))return{rule:"plugin_manifest",why:"it holds a plugin manifest (.claude-plugin/plugin.json), which a saved skill cannot hold; package only the folder that holds SKILL.md, and leave out any .claude-plugin folder"};let d=F(t,(n)=>k.test(n));if(d>1)return{rule:"multiple_skill_md",why:`it holds ${d} files named SKILL.md, counting every folder and any letter case, and a saved skill can hold one; package each skill's folder by itself, and rename a SKILL.md that is only an example`};return a&&f(a)}function f(i){let[,e]=yne.exec(Buffer.from(i.subarray(0,$Q)).toString("utf8"))??[];if(e===void 0||e.includes("---"))return;let{frontmatter:s}=Ld(`---
${e}
---
`,void 0,{untrusted:!0}),t=typeof s.name==="string"?s.name.toLowerCase():"";if(LQi.some((r)=>t.includes(r)))return{rule:"reserved_word_in_name",why:`the name in its SKILL.md header contains "claude" or "anthropic", which a saved skill's name cannot include`};if(typeof s.description!=="string")return;let l=s.description.trim(),a=s0(l);if(a>tNr)return{rule:"description_too_long",why:`the description in its SKILL.md header has ${a} characters, and a saved skill's description can hold ${tNr}`};return HQi(l)?{rule:"description_has_xml_tag",why:"the description in its SKILL.md header contains angle brackets, which a saved skill's description cannot include"}:void 0}
export{tNr,DQi,LQi,HQi,W2l,G2l};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pe,Ly}from"