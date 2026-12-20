// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-t7spt2d1.js
// Offset: 227456075
// Region: 227456105 to 227457153

")}var a="Launch and drive this project's app to see a change working. Use when asked to run, start, or screenshot the app, or to confirm a change works in the real app (not just tests). First looks for a project skill that already covers launching the app; otherwise falls back to built-in patterns per project type (CLI, server, TUI, Electron, browser-driven, library).";function h(){let r=$o(zNr);Xu({name:"run",menuDescription:"Launch this project\u2019s app to see your change working",description:a,userInvocable:!0,files:async()=>({...await n().then((t)=>t.RUN_EXAMPLE_FILES),...(await r())?.files}),async getPromptForCommand(t,p,s){let{SKILL_MD:i}=await n(),e=[Ld(i).content.trimStart()],o=await r();if(o&&s)e.push(o.note);if(t)e.push(`## User Request

${t}`);return[{type:"text",text:e.join(`

`)}]}})}export{h as registerRunSkill};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{gv}from"