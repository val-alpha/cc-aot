// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-6j9ej4xg.js
// Offset: 199026347
// Region: 199026377 to 199027138

")}var Fi="Create a new Cowork plugin from scratch, or customize an installed plugin for a specific organization. Use when: customize plugin, set up plugin, configure plugin, tailor plugin, adjust plugin settings, customize plugin connectors, customize plugin skill, tweak plugin, modify plugin configuration, create a plugin, build a plugin, make a new plugin, develop a plugin, scaffold a plugin.";function en(){Xu({name:lfs,description:Fi,userInvocable:!1,isEnabled:()=>wy()||ch()||r.CLAUDE_CODE_COWORK_PLUGIN_SKILL&&!wW(),files:()=>Zo().then((e)=>e.SKILL_FILES),async getPromptForCommand(e){let{SKILL_MD:o}=await Zo(),n=[o.trimStart()],s=e?.trim();if(s)n.push(`## User Request

${s}`);return[{type:"text",text:n.join(`

`)}]}})}function tn(){return import("