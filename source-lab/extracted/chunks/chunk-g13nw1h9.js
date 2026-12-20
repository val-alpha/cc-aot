// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-g13nw1h9.js
// Offset: 227431683
// Region: 227431713 to 227437335

")}var A="claude-code-docs",P=`Answer questions about Claude Code itself: commands, flags, settings, hooks, skills, MCP servers, subagents, IDE integrations, sandboxing, deployment, and Claude Tag (Claude in Slack). Verifies against the running build before recommending any command, flag, or setting.
`,I=P+`TRIGGER when: user asks how Claude Code works ("Can Claude\u2026", "Does Claude\u2026", "How do I\u2026", "Is there a way to\u2026"); user asks about a slash command, CLI flag, settings key, hook, skill, MCP server, subagent, keybinding, or .claude/ directory; user wants to configure, customize, or troubleshoot Claude Code; user asks about Claude in Slack or Claude Tag ("what is Claude Tag", "can Claude live in Slack", "@Claude in Slack", "/install-slack-app", "set up Claude for my Slack workspace"); YOU are about to recommend a Claude Code slash command, flag, or setting and have not verified it exists in this build.
`+"SKIP: questions about building applications with the Claude API or Anthropic SDK (use /claude-api), general programming questions, questions about the user's own codebase.";function E(i,s){let t=[],o=i.options.commands.filter((e)=>!e.isHidden),a=(e)=>e.type!=="prompt"||e.source==="builtin"||e.source==="bundled",u=o.filter(a);if(u.length>0){let e=u.map((n)=>{let d=n.aliases?.length?` (aliases: ${n.aliases.map((p)=>`/${p}`).join(", ")})`:"";return`- /${n.name}${d}: ${n.description}`}).sort();t.push(`**Available commands (${u.length} in this build):**
${e.join(`
`)}`)}let g=lVl();t.push(`**\`claude plugin\` CLI subcommands (${g.length} available in this session; run from a shell, not the prompt):**
`+g.map((e)=>`- claude ${e.usage}${e.aliases?` (aliases: ${e.aliases.join(", ")})`:""}: ${e.description}`).join(`
`));let f=Nss(),y=f.enabled?" For any question about it \u2014 availability, authoring cases, graders, flags, the results JSON, the report, the sandbox, CI, troubleshooting \u2014 or about `/skill-doctor`, read `references/plugin-eval-quickref.md`, then the matching section of `references/plugin-eval.md`; they are the offline floor and there is no public docs page yet.":"";t.push(`**Plugin eval:** ${f.text}${y}`);let c=o.filter((e)=>!a(e));if(Jmo(c),c.length>0){let e=c.filter((n)=>!n.isMcp||n.loadedFrom==="mcp"||pbt(n.name)).map((n)=>n.loadedFrom==="mcp"||n.isMcp?`- /${n.name}`:`- /${n.name}: ${n.description}`).sort();t.push(`**Custom skills configured:**
${e.join(`
`)}`)}let h=i.options.agentDefinitions.activeAgents.filter(fet);if(h.length>0){let e=h.map((n)=>`- ${n.agentType}: ${n.whenToUse}`).sort();t.push(`**Custom agents configured:**
${e.join(`
`)}`)}let m=i.options.mcpClients;if(m&&m.length>0){let e=m.map((n)=>`- ${n.name}`).sort();t.push(`**Configured MCP servers:**
${e.join(`
`)}`)}let C=HXr();if(C.length>0)t.push(`**Settings keys configured (values omitted):** ${C.join(", ")}. To see values, the user can run \`/config\` or open their settings files.`);let k=Be({ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.1.337",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2026-12-04T04:46:11Z",GIT_SHA:"880a43ce831a9c306f0191847d8afc895dd017e8",HOOKS_WORKER_URL:"/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",DD_SOURCEMAP_GROUP:"default"}.VERSION,"-"),b=GNr(s).filter(([e])=>pHt(e,k)).slice(-10).reverse();if(b.length>0){let e=b.map(([n,d])=>`### ${n}
`+d.map((p)=>`- ${p}`).join(`
`));t.push(`**Recent releases (you are running v${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.1.337",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2026-12-04T04:46:11Z",GIT_SHA:"880a43ce831a9c306f0191847d8afc895dd017e8",HOOKS_WORKER_URL:"/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",DD_SOURCEMAP_GROUP:"default"}.VERSION}):**
${e.join(`

`)}`)}if(eFe())t.push("**Provider context:** This session is not using Anthropic's first-party API. WebSearch may be unavailable, `/feedback` is unavailable, and some features behave differently \u2014 check the docs page for the user's specific provider. Direct issues to https://github.com/anthropics/claude-code/issues.");return t.join(`

`)}function L(i,s,t,r){let o=[i],a=E(t,r);if(o.push(`---

# Current Build

Generated from the running Claude Code binary at invocation time. This is ground truth \u2014 it overrides your training data and any documentation when they disagree about what exists in this build.

${a}`),s.trim())o.push(`---

## User Request

${s}`);return o.join(`

`)}function N({disabled:i=!1}={}){Xu({name:A,menuDescription:"Answer questions about Claude Code features and settings",description:I,allowedTools:["Read","Grep","Glob","WebFetch(domain:code.claude.com)","WebFetch(domain:platform.claude.com)"],argumentHint:"[question]",userInvocable:!0,files:()=>v().then((s)=>s.SKILL_FILES),isEnabled(){return!i&&S("tengu_birch_kettle",!1)},async getPromptForCommand(s,t){l("tengu_claude_code_skill_loaded",{has_args:s.trim().length>0});let[r,{SKILL_PROMPT:o}]=await Promise.all([meo(t.storageV5),v()]);return[{type:"text",text:L(o,s,t,r)}]}})}export{N as registerClaudeCodeSkill};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{azs,YRc}from"