// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-7r1g8cfm.js
// Offset: 227417345
// Region: 227417375 to 227418336

"),{cmd:e,prefixArgs:s}=Xc({pinToCurrentBinary:!0}),c="",r=qo([e,...s]),a=await d(e,s)?`## Which \`claude\` to run

Where you start \`run\` outside the sandbox yourself, write \`claude\` as \`${r}\`, in the offer too, so that a file on the PATH can't take its place.
`:`## Which \`claude\` to run

In every command line above, \`claude\` stands for the program that runs this session. Run it as \`${r}\`, because a \`claude\` on the PATH can be another build, without these commands.
`,n=`${Ld(o).content}
${a}`;return[{type:"text",text:t.trim()===""?n:`${n}
## User Request

${t}`}]}})}async function d(t,o){let e=o.length===0?await op("claude"):null;if(e===null)return!1;try{return await i(e)===await i(t)}catch{return!1}}export{E as registerEvalBuilderSkill};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import"