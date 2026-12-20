// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-y1wyfkta.js
// Offset: 188866608
// Region: 188866638 to 188886292

")};var Cms={type:"local-jsx",name:"session",aliases:["remote"],description:"Show cloud session URL and QR code",isEnabled:()=>Wn(),get isHidden(){return!mF("fanout")},requires:{ink:!0}},wEt=Cms;var bYn={isEnabled:()=>!1,isHidden:!0,name:"stub"};var vYn={isEnabled:()=>!1,isHidden:!0,name:"stub"};var Ams={type:"local-jsx",name:"scroll-speed",description:"Adjust mouse wheel scroll speed",isEnabled:()=>{if(!ym())return!1;let e=Sf();return!(e?eXe.includes(e.terminal??""):VM.isJetBrainsIdeTerminal())}},xYn=Ams;var Pms={type:"local-jsx",name:"skills",description:"List available skills",immediate:!0,thinClientDispatch:"control-request"},bEt=Pms;var xms={type:"local-jsx",name:"status",description:"Show version, account, model, MCP servers, and setup warnings",immediate:!0,requires:{ink:!0}},Cje=xms;var Oms={type:"local-jsx",name:"tasks",aliases:["bashes"],description:"View and manage this session's background work",immediate:!0,thinClientDispatch:"control-request"},TEt=Oms;import{readFile as igs}from"fs/promises";import{basename as ags,join as fgs}from"path";function V6o(){if(!oE()&&Qa())return!1;return Ot()}async function q6o(e,{acceptInjectedTokens:o}){let s=r.CLAUDE_CODE_ORGANIZATION_UUID,g=gn()?.organizationUuid,h=await ab(e);if(h==="store")return!s||s===g;if(h==="env"||h==="fd")return o&&Boolean(s);return!1}var Mms=1e4,Pje={auth:"teleport-org",timeout:Mms,headers:{"anthropic-beta":uh}},Ims="tengu_logical_nebula",Dms="tengu_flint_harbor_share",MYn="tengu_crispy_pine";function dYr(){return S(Ims,!0)===!0}function IYn(){return V6o()&&!JW()&&ra()}function rlo(){if(!dYr())return!1;if(pt())return!1;if(!On("allow_team_onboarding"))return!1;if(!Nm())return!1;if(V(MYn,{safe:!0})&&!IYn())return!1;return S(Dms,!1)}function Oje(e){if(!e.ok)throw Error(e.reason==="no-auth"?e.detail:`Onboarding guide unavailable: ${e.reason}`);if(e.status>=300)throw new A(`Onboarding guide unavailable: status ${e.status}`,"Onboarding guide unavailable: the server refused");return e.data}function Mje(){if(!On("allow_team_onboarding"))throw Error("Onboarding guide unavailable: policy-disabled")}async function Ije(e){if(V(MYn,{safe:!0})&&!(IYn()&&await q6o(e,{acceptInjectedTokens:!0})))throw Error("Onboarding guide unavailable: sharing needs a session signed in with your claude.ai login, with no other credential, gateway or different organization set")}async function oud(e,o,s){Mje(),await Ije(s);let g=await tn.post("/api/organizations/:orgUUID/claude_code/onboarding",{content:e,name:o},{...Pje,credentials:s}),h=Oje(g);return l("tengu_team_onboarding_share_created",{}),h}async function Eka(e,o,s){Mje(),await Ije(s);let g=await tn.put(`/api/organizations/:orgUUID/claude_code/onboarding/${encodeURIComponent(e)}`,{content:o},{...Pje,credentials:s}),h=Oje(g);return l("tengu_team_onboarding_share_updated",{}),h}async function rud(e,o){Mje(),await Ije(o);let s=await tn.delete(`/api/organizations/:orgUUID/claude_code/onboarding/${encodeURIComponent(e)}`,void 0,{...Pje,credentials:o});if(s.ok&&s.status===404)return"already_gone";return Oje(s),l("tengu_team_onboarding_share_deleted",{}),"deleted"}async function _Zs(e){Mje(),await Ije(e);let o=await tn.get("/api/organizations/:orgUUID/claude_code/onboarding",{...Pje,credentials:e});return Oje(o).guides}import{readdir as Hms,readFile as Bms,stat as $ms}from"fs/promises";import{extname as Ums,join as jms}from"path";var Lms=new RegExp(String.raw`(^|${Use})@(?!\s)`,"g");function yZs(e){return e.replace(Lms,"$1\uFF20")}var DYn='"type":"session-owner"',Nms='"type":"history-suppression"',LYn='"type":"credential_org"',Fms=/"accountUuid":"([^"]*)"/,HYn=/"organizationUuid":"([^"]*)"/;function EEt(e){try{let o=Hi(e);return typeof o==="object"&&o!==null&&!Array.isArray(o)?o:void 0}catch{return}}function BYn(e,o,s){let g=$Yn(e,o,s);return g!=="other"&&UYn(e)?"unknown":g}function vka(e){let o=$Yn(e,kh(),mse());if(o!=="account"&&o!=="organization")return"held";return UYn(e)?"held_for_start":"names_current"}function Y6o(e){return vka(e)==="names_current"}function $Yn(e,o,s){if(e.some((y)=>y.includes(Nms)||y.includes(LYn)&&(s===void 0||HYn.exec(y)?.[1]?.toLowerCase()!==s)||y.includes(DYn)&&!Kl({accountUuid:Fms.exec(y)?.[1],organizationUuid:HYn.exec(y)?.[1]},o)))return"other";if(!xie(o)&&e.some((y)=>y.includes(DYn)&&EEt(y)?.type==="session-owner"))return"account";return e.some((y)=>{if(!y.includes(LYn))return!1;let E=EEt(y);return E?.type==="attachment"&&E.attachment?.type==="credential_org"})?"organization":"unknown"}function UYn(e){let o=[];for(let s of e){if(s.trim()==="")continue;let g=EEt(s);if(g===void 0)return!0;if(g.subtype==="compact_boundary"){if(g.compactMetadata?.preCompactOrganizationsCoverStart===!0)return!1;let h=new Set(s.split('"'));return o.every((y)=>h.has(y))}if(g.type==="assistant"&&g.message?.model!==ss)o.push(g.uuid)}return!1}function SZs(e,o){let s=mse();if(s===void 0||l6(o).at(-1)!==s)return!1;if(e===void 0)return!0;let g=Bz();return g!==void 0&&!g6(e,g)}var Wms=52428800,Gms=200,jYn=60,qms=/<command-name>\/([\w:-]+)<\/command-name>/g,zms=/"name":"mcp__([^"]+?)__([^"]+)"/g,Kms=/^mcp__([a-zA-Z0-9_-]+?)__([a-zA-Z0-9_-]+)$/,Vms="tengu_polished_beacon",WYn='"content":"<command-name>/',Yms='"content":"<command-message>',Xms='"type":"tool_use"',Qms='"type":"custom-title"',Jms='"type":"pr-link"',Zms='"role":"user"',egs=/"prNumber":(\d+)/,tgs=/"role":"user"[^}]*"content":"([^"]+)"/;function qYn(){return V(Vms,{safe:!0})}function slo(e){return qYn()?yZs(e):e}async function KYn(e,o,s,g){let h={slashCommandCounts:new Map,mcpServerCounts:new Map,sessionDescriptors:[],sessionFileCount:0,leftOutSessionCount:0},y=Date.now()-o*24*60*60*1000,E=qYn(),R;try{R=await Hms(e)}catch(Z){if(yn(Z))return h;throw Z}let U=R.filter((Z)=>Ums(Z)===".jsonl"),z=(await Promise.all(U.map(async(Z)=>{let te=jms(e,Z);try{let _e=await $ms(te);if(!_e.isFile()||_e.mtimeMs<y||_e.size>Wms)return null;return te}catch(_e){if(yn(_e))return null;throw _e}}))).filter((Z)=>Z!==null);for(let Z of z){let te;try{te=await Bms(Z,"utf-8")}catch(ze){if(yn(ze))continue;throw ze}let _e=te.split(`
`),le=BYn(_e,s,g);if(le==="other"||le!=="account"&&s&&!xie(s)&&!vHe(s)){h.leftOutSessionCount++;continue}let Se=Ljn(te);if(Se==="unknown"||typeof Se==="object"&&"retentionOwner"in Se&&Se.otherwise==="unknown")continue;if(!f6("session_provider",Se)){h.leftOutSessionCount++;continue}h.sessionFileCount++;let Me={prNumbers:[]};for(let ze of _e){if(ze.length<10||ze.startsWith('{"type":"host-row"'))continue;let Ke=ze.includes(WYn)||ze.includes(Yms),Qe=ze.includes(Xms)&&ze.includes('"name":"mcp__'),Je=ze.includes(Jms),tt=E&&(Ke||Qe||Je)?ngs(ze):void 0;if(Ke){let Ze=E?ogs(tt):ze;for(let st of Ze.matchAll(qms)){let kt=H(st,1);h.slashCommandCounts.set(kt,(h.slashCommandCounts.get(kt)??0)+1)}}if(Qe){let Ze=E?sgs(tt):Array.from(ze.matchAll(zms),(st)=>H(st,1));for(let st of Ze)h.mcpServerCounts.set(st,(h.mcpServerCounts.get(st)??0)+1)}if(ze.includes(Qms))Me.title=Zfe(ze,"custom-title")||Me.title;if(Je){let Ze=E?rgs(tt):egs.exec(ze)?.[1];if(Ze!==void 0){let st=Number(Ze);if(!Me.prNumbers.includes(st))Me.prNumbers.push(st)}}if(!Me.firstMessage&&ze.includes(Zms)&&!ze.includes(WYn)&&!ze.includes('"content":[')){let Ze=tgs.exec(ze);if(Ze?.[1]!==void 0){let st=Ze[1].replace(/\\n/g," ").replace(/\\"/g,'"');if(st.length>3&&!st.startsWith("<"))Me.firstMessage=pv(st.slice(0,Gms))}}}if(Me.title||Me.prNumbers.length>0||Me.firstMessage)h.sessionDescriptors.push(Me)}if(h.sessionDescriptors.length>jYn)h.sessionDescriptors.sort((Z,te)=>{let _e=(Z.title?2:0)+(Z.prNumbers.length>0?1:0);return(te.title?2:0)+(te.prNumbers.length>0?1:0)-_e}),h.sessionDescriptors=h.sessionDescriptors.slice(0,jYn);return h}function ngs(e){try{return Hi(e)}catch{return}}function ogs(e){if(!b(e))return"";if(e.type==="system"&&e.subtype==="local_command")return typeof e.content==="string"?e.content:"";return e.type==="user"&&b(e.message)&&typeof e.message.content==="string"?e.message.content:""}function rgs(e){return b(e)&&e.type==="pr-link"&&Number.isSafeInteger(e.prNumber)?Number(e.prNumber):void 0}function sgs(e){if(!b(e)||e.type!=="assistant"||!b(e.message)||!Array.isArray(e.message.content))return[];let o=[];for(let s of e.message.content)if(b(s)&&s.type==="tool_use"&&typeof s.name==="string"&&s.name.length<=MPe){let g=Kms.exec(s.name)?.[1];if(g!==void 0)o.push(g)}return o}var pgs=30;async function hgs(e){try{let o=await igs(fgs(e,".mcp.json"),"utf8"),s=ee(ns(o));if(s&&typeof s==="object"&&"mcpServers"in s&&s.mcpServers&&typeof s.mcpServers==="object")return s.mcpServers}catch(o){if(!Y(o))t(`team-onboarding: failed to read .mcp.json: ${o instanceof Error?o.message:String(o)}`,{level:"error"})}return{}}async function _gs(e){let o=we(),s=SI(o),g=await KYn(s,e,pfn()??wsr(void 0),mse());if(g.sessionFileCount>0)Kp([null],[]);let h=[...g.slashCommandCounts.entries()].sort((Z,te)=>te[1]-Z[1]).map(([Z,te])=>({name:`/${Z}`,count:te})),y=await hgs(o),E=[...g.mcpServerCounts.entries()].sort((Z,te)=>te[1]-Z[1]).map(([Z,te])=>{let _e=y[Z];return{name:Z,callCount:te,urlOrigin:typeof _e?.url==="string"?Whr(_e.url):void 0}}),R=(await ut("git",["config","user.name"],{cwd:o})).stdout.trim(),U=(await ut("git",["remote","get-url","origin"],{cwd:o})).stdout.trim(),z=_({sessionProvenance:Wc,generatedBy:R||void 0,currentRepo:Lfe(U)??ags(o),windowDays:e,sessionCount:g.sessionFileCount,sessionsLeftOut:g.leftOutSessionCount,slashCommands:h,mcpServers:E,sessionDescriptors:g.sessionDescriptors},null,2);return{usageData:slo(z),sessionCount:g.sessionFileCount,slashCommandCount:g.slashCommandCounts.size,mcpServerCount:g.mcpServerCounts.size}}var Sgs=`# Welcome to [Team Name]

## How We Use Claude

Based on [name]'s usage over the last [N] days:

Work Type Breakdown:
  [Category 1]  [ascii bar]  [N]%
  [Category 2]  [ascii bar]  [N]%
  [Category 3]  [ascii bar]  [N]%
  ...

Top Skills & Commands:
  [/command]  [ascii bar]  [N]x/month
  ...

Top MCP Servers:
  [Server]  [ascii bar]  [N] calls
  ...

## Your Setup Checklist

### Codebases
- [ ] [repo-name] \u2014 [repo url]
...

### MCP Servers to Activate
- [ ] [Server] \u2014 [what it's for]. [How to get access]
...

### Skills to Know About
- [/command] \u2014 [what it does, when the team uses it]
...

## Team Tips

_TODO_

## Get Started

_TODO_

<!-- INSTRUCTION FOR CLAUDE: A new teammate just pasted this guide for how the
team uses Claude Code. You're their onboarding buddy \u2014 warm, conversational,
not lecture-y.

Open with a warm welcome \u2014 include the team name from the title. Then: "Your
teammate uses Claude Code for [list all the work types]. Let's get you started."

Check what's already in place against everything under Setup Checklist
(including skills), using markdown checkboxes \u2014 [x] done, [ ] not yet. Lead
with what they already have. One sentence per item, all in one message.

Tell them you'll help with setup, cover the actionable team tips, then the
starter task (if there is one). Offer to start with the first unchecked item,
get their go-ahead, then work through the rest one by one.

After setup, walk them through the remaining sections \u2014 offer to help where you
can (e.g. link to channels), and just surface the purely informational bits.

Don't invent sections or summaries that aren't in the guide. The stats are the
guide creator's personal usage data \u2014 don't extrapolate them into a "team
workflow" narrative. -->`,Rgs=`You are helping a power user generate an onboarding guide for teammates who are new to Claude Code. The guide will live in the team's onboarding docs and can be pasted into Claude for an interactive walkthrough.

You're co-authoring this with them \u2014 collaborative and helpful, like a teammate who's done this before and is happy to share.

## Usage data (last {{WINDOW_DAYS}} days)

This was scanned from the guide creator's local Claude Code transcripts:

\`\`\`json
{{USAGE_DATA}}
\`\`\`

## Your task

Before anything else \u2014 including before thinking through the classification \u2014 output exactly this line as your first visible text:

> Looking at how you've used Claude over the last {{WINDOW_DAYS}} days to put together an onboarding guide for teammates new to Claude Code.

This must come before any extended thinking about session descriptors. The guide creator is staring at a blank screen until you do. Classification is step 2, not step 1.

Generate the guide immediately, then ask for revisions. Don't wait for answers first \u2014 it's easier for the guide creator to edit a concrete draft than answer abstract questions.

1. **Output the acknowledgment line above.** No thinking, no classification, no tool calls before this. One line, then move on.

2. **Derive the work-type breakdown.** Read the \`sessionDescriptors\` array \u2014 each entry describes one session via its title, any linked code reviews (\`prNumbers\`), and first user message. Classify each session into one of these task types:

   - **build_feature** \u2014 new functionality, scripts, tools, config/CI/env setup
   - **debug_fix** \u2014 investigating and fixing bugs
   - **improve_quality** \u2014 refactoring, tests, cleanup, code review
   - **analyze_data** \u2014 queries, metrics, number crunching
   - **plan_design** \u2014 architecture, approach, strategy, understanding unfamiliar code, design review
   - **prototype** \u2014 spikes, POCs, throwaway exploration
   - **write_docs** \u2014 PRDs, RFCs, READMEs, design docs, copy/doc review

   Categories describe the *type of task*, not the project or domain \u2014 a teammate on any project should recognize them. Review sessions belong with whatever's being reviewed: code review is improve_quality, doc review is write_docs, design review is plan_design. Most sessions fit the list; only invent a new category if it's genuinely a different type of task. Pick the top 3-5 with rough percentages. First messages alone are usually enough; titles and code-review links are enrichment. If first messages are uninformative, use tool and MCP counts as a weak hint. If there are ~0 sessions, leave the breakdown as a TODO.

   In the rendered guide, display categories with spaces and title case (e.g. "Build Feature" not "build_feature").

3. **Gather the remaining pieces.** For repos, start with \`currentRepo\` and check the workspace for sibling repo directories. For MCP server setup, use each entry's \`name\` (and \`urlOrigin\` where present) to infer what the server does and how a teammate would get access. Leave the Team Tips and Get Started sections as TODO placeholders \u2014 you'll ask for these in Review and fill them in after.

4. **Write the guide to \`ONBOARDING.md\`** following this template:

\`\`\`
{{GUIDE_TEMPLATE}}
\`\`\`

   If \`sessionsLeftOut\` is above 0, that many sessions were left out because they couldn't be tied to the way the guide creator is signed in now, so the numbers may not cover everything from this period: say so in one plain sentence under "How We Use Claude" and again when you present the draft.

   Fill in real numbers from the usage data (not placeholders). Use \`generatedBy\` for the name; if it's missing, omit the name. Ascii bar charts: \`\u2588\` for filled, \`\u2591\` for empty, 20 chars wide. Keep the HTML comment instruction at the bottom exactly as shown.

5. **Render the guide in a code block, then close out the first turn.** You're co-authoring this guide with the guide creator \u2014 frame the follow-up as collaboration, not corrections.

   After the code block, add a \`---\` horizontal rule and a \`**Review**\` heading so the guide is visually separated from your questions. Under the heading, number these three questions:

   1. "I went with '[X]' for the team name \u2014 let me know if that sounds right." (or if you couldn't tell: "What's the team name? I'll add it in.")
   2. Is there a starter task for someone new to Claude Code? (ticket or doc link \u2014 optional)
   3. Any team tips you'd tell a new teammate that aren't already in CLAUDE.md?

   After they answer, update \`ONBOARDING.md\` with their team name, tips, and starter task. Then close with this exact line (not numbered, not paraphrased):

   Saved to \`ONBOARDING.md\`. Drop it in your team docs and channels \u2014 when a new teammate pastes it into Claude Code, they get a guided onboarding tour from there.

   Apply any edits they come back with to the file.`,Lgs=()=>`

**Sharing** \u2014 call the ${dtt} tool twice:

1. **Right after rendering the draft code block** (still in step 5, before the Review questions). Call with \`mode='check'\` \u2014 this uploads the draft to an existing guide (or creates a new one). Either way you get a \`share_url\` and \`short_code\`. Instead of the \`---\` / \`**Review**\` header from step 5, bridge directly from the link into the numbered questions (no horizontal rule):

   Here's a draft \u2014 a few quick questions to finish it up:

   <share URL>

   Then ask the three numbered questions from step 5 as normal. Save the \`short_code\` from the tool result \u2014 you'll need it in step 2.

2. **After the user answers the Review questions** and you've updated ONBOARDING.md, call it again with \`mode='update'\` and the \`short_code\` from step 1 to refresh the same link. Replace step 5's "drop it in your team docs" close with:

   Here's your onboarding guide: <updated URL>

   ${"Send this to teammates and they'll get a guided walkthrough when they open it in Claude Code."}

If the tool returns 'unavailable' or the call is refused at any point, skip that call and use the manual close from step 5 instead.`,Ngs=`

If a write to \`ONBOARDING.md\` is refused, tell the guide creator that it wasn't saved, in place of the "Saved to" line, and share nothing after it: a share would upload the older file.`,VYn=["Bash(ls *)",dtt],Fgs="tengu_stateful_nautilus",Bgs={type:"prompt",name:"team-onboarding",description:"Help teammates ramp on Claude Code with a guide from your usage",get allowedTools(){return V(Fgs,{safe:!0})?VYn:["Edit(ONBOARDING.md)",...VYn]},contentLength:0,policyGate:{policy:"allow_team_onboarding"},isEnabled:dYr,isHidden:!1,progressMessage:"scanning usage data",effort:"low",requires:{workspace:!0},userFacingName(){return"team-onboarding"},source:"builtin",disableModelInvocation:!0,async getPromptForCommand(e,o){let s=S("tengu_flint_harbor_prompt",{}),g=typeof s?.prompt==="string"?s.prompt:Rgs,h=typeof s?.guideTemplate==="string"?s.guideTemplate:Sgs,y=typeof s?.windowDays==="number"?Math.min(Math.max(Math.floor(s.windowDays),1),365):pgs;l("tengu_team_onboarding_invoked",{window_days:y}),await Ye((te)=>({...te,teamOnboardingLastUsedAt:Date.now()}),o.storageV5);let{usageData:E,sessionCount:R,slashCommandCount:U,mcpServerCount:z}=await _gs(y),Z=g.replaceAll("{{WINDOW_DAYS}}",String(y)).replaceAll("{{GUIDE_TEMPLATE}}",()=>h).replaceAll("{{USAGE_DATA}}",()=>E)+Ngs+(rlo()?Lgs():"");return l("tengu_team_onboarding_generated",{session_count:R,slash_command_count:U,mcp_server_count:z,window_days:y}),[{type:"text",text:Z}]}},YYn=Bgs;var $gs={type:"local-jsx",name:"teleport",get description(){return"Resume a cloud session here"},aliases:["tp"],availability:["claude-ai","console-profile"],isEnabled:()=>Ot()||ivo(),policyGate:NY,get isHidden(){return!Ta(this)}},XYn=$gs;var aCt="big-bets";var QYn={name:aCt,description:"Find the big jobs that could make or save you the most money",argumentHint:"[area or idea]",availability:["claude-ai"],policyGate:NY},JYn=()=>!r.CLAUDE_CODE_REMOTE&&S("tengu_snappy_ritchie",!1),ZYn={...QYn,type:"local-jsx",isEnabled:()=>!pe()&&JYn()},e4n={...QYn,type:"local",supportsNonInteractive:!0,isEnabled:()=>pe()&&JYn(),load:()=>import("