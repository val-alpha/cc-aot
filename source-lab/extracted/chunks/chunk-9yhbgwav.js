// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-9yhbgwav.js
// Offset: 219236890
// Region: 219236920 to 219239020

")]),a=await n.serverSessionToolTable();return{[yta]:a===void 0?s.pluginDeclarationsOf({ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.1.337",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2026-12-04T04:46:11Z",GIT_SHA:"880a43ce831a9c306f0191847d8afc895dd017e8",HOOKS_WORKER_URL:"/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",DD_SOURCEMAP_GROUP:"default"}.VERSION,t.builtinToolSchemasOf(EV()??e.options.tools)):s.coreDeclarationsOf({ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.1.337",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2026-12-04T04:46:11Z",GIT_SHA:"880a43ce831a9c306f0191847d8afc895dd017e8",HOOKS_WORKER_URL:"/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",DD_SOURCEMAP_GROUP:"default"}.VERSION)+a,"examples/pane.tsx":o.EXAMPLE_PANE,"examples/pane-state.d.ts":o.EXAMPLE_PANE_STATE,"examples/pane.test.tsx":o.EXAMPLE_PANE_TEST,"examples/band.tsx":o.EXAMPLE_BAND,"examples/band-state.d.ts":o.EXAMPLE_BAND_STATE,"examples/menu.tsx":o.EXAMPLE_MENU,"examples/menu.test.tsx":o.EXAMPLE_MENU_TEST,"examples/tool-call.ts":o.EXAMPLE_TOOL_CALL,"reference.md":o.REFERENCE_MD,...o.LOOK_FILES}}var wta=(e)=>`The engine could not write this skill's folder, ${e}, this time, so the files named below under it are absent; once the engine has loaded the mod from its folder the same declarations are in its \`.claude-plugin/types/claude-code/index.d.ts\`.

`;function bta(e,o){let s=Ld(e.replace(/\r\n/g,`
`)).content.trim();return o.trim()===""?s:`${s}

## User Request

${o}`}var PFr=Object.freeze({name:eRn,description:gta,menuDescription:"Write a mod: a live pane, view or behaviour change in Claude Code",userInvocable:!0,files:Sta,async getPromptForCommand(e,o,s){let{SKILL_MD:t}=await import("