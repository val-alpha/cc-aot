// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-09naqhdj.js
// Offset: 199014500
// Region: 199014530 to 199026347

"),Te=await ae(!h||h===`${N} plus uncommitted changes`&&ht(N)!==void 0?"":ht(h),X(o)),re=Te!==void 0&&/^https?:\/\//i.test(N)?await bC():void 0;if(Te!==void 0&&(re===void 0||re!==null&&N.toLowerCase().replace(/^https?:\/\//,"").startsWith(`${re.host}/${re.owner}/${re.name}/`.toLowerCase())))Tt=zn(Te,C,["text","json"].includes(kP()??"")),At="commit"in Te}let We={text:""};if(!o.options?.isSkillPreload){if(Ge)We=await Pi(T,k,h,_e);let ae=s??b;l("tengu_code_review_routed",{effort_level:p(k),effort_source:p(s!==void 0?"explicit":b!==void 0?"last_used":y?"ultra_fallback":"session"),routed_to_workflow:!1,uses_report_findings_tool:P,report_findings_declared_by:me(R==="offer"&&!H?void 0:R),has_fix:f,has_comment:u,has_target:h.length>0,has_review_md:At,is_ultra_fallback:y,low_variant:k==="low"?p(ai[E]??"default"):void 0,model_family:p(E),cell:p(x.cell),finder_budget:We.budget,agent_tool_available:Ge,threaded_effort:ae!==void 0?p(ut(E,ae)):void 0,findings_limit:p(L.stated===void 0?"default":L.stated==="all"?"all":"number"),findings_limit_value:typeof L.stated==="number"?L.stated:void 0})}let xt=o.options?.isSkillPreload||o.agentId!==void 0||y||C||R==="offer"||x.measuredExternal?null:L8l(o.storageV5,o.credentials),Yn=xt!==null?`

After you finish the review, end your response with this exact line on its own:
${xt}`:"",It=vi(N,M),Rt=_e===null||It?.byUrl?It:void 0,Vn=h?`Review target: \`${h}\`

${Rt?bi(Rt,{comment:u,fix:f,willRunAsFork:C}):""}`:"",Kn=_e?.preamble??"";return[{type:"text",text:`${Se}${qn}${Vn}${Kn}${We.text}${di(x.cell,U,Ge,P,L.stated)}${He}${Tt}${u?M?fi(N,G):mi(G):""}${f?ki(P,G):""}${P&&!ke?gi:""}${R==="message"&&!ke?yi:""}${Ce}${Yn}`}]}async function Pi(e,o,n,s){if(!te[Me(e)][o].finderBudgetHint)return{text:""};let h=s?n?void 0:await s.countDiffLines():await Li(n);if(h===void 0)return{text:""};let u=Math.max(2,Math.min(8,Math.ceil(h/150)));if(!n&&!s)return{text:`The committed diff (@{upstream}...HEAD) is about ${h} lines. Uncommitted changes aren't counted here, so treat this as a floor \u2014 start with about ${u} finder subagents (min 2, max 8) and scale up if Phase 0 finds additional working-tree scope.

`,budget:u};return{text:`This diff is about ${h} lines. Spawn about ${u} finder subagents (min 2, max 8) \u2014 scale your investigation depth to the diff size rather than using a fixed large fleet.

`,budget:u}}function ht(e){return e.length<=256&&/^[@\w](?:[@\w/~^-]|\.(?!\.))*\.\.\.?[@\w](?:[@\w/~^-]|\.(?!\.))*$/.test(e)&&!/-g[0-9a-f]+[~^@\d-]*$/i.test(e)?e:void 0}async function Li(e){let o=e?ht(e):"@{upstream}...HEAD";if(o===void 0)return;try{let{stdout:n,code:s}=await vt(jt(),[...yS,"-c","core.askPass=","diff","--no-ext-diff","--no-textconv","--numstat","--end-of-options",o,"--",":(top)"],{timeout:5000,useCwd:!0,env:{...Ur({GIT_LITERAL_PATHSPECS:"0"}),[["SELF_HOSTED","RUNNER_POOL_SECRET"].join("_")]:void 0,[["SELF_HOSTED","RUNNER_ENVIRONMENT_SECRET"].join("_")]:void 0}});if(s!==0)return;let h=0;for(let u of n.split(`
`)){let f=u.match(/^(\d+)\t(\d+)\t/);if(f)h+=Number(f[1])+Number(f[2])}return h>0?h:void 0}catch{return}}function Vo(e,o){let{explicit:n,ultraFallback:s}=e,h=s?"max":n??wt(e,o),f=o.loopModel?Bbo(o,{turnEffort:h})??h:h??yL(o);return f===void 0?"medium":S$(f)}function Di({ultraFallback:e,fix:o,post:n,comment:s,gitlabTarget:h,unrecognizedLevel:u,lastUsed:f,level:g,willRunAsFork:w,context:y}){let b=s?h?"when the target is a GitLab merge request, your `--comment` is what posts the findings as one general MR note via glab":"when the target is a GitHub PR, your `--comment` is what posts the findings as inline PR comments":h?"this local review will not post to GitLab; `--comment` is the flag that posts local findings as a general MR note":"this local review will not post to GitHub; `--comment` is the flag that posts local findings as inline PR comments",k=(E)=>n?`${E}(The typed \`--post\` applies only to the \`/code-review ultra\` cloud review and was ignored \u2014 ${b}. Tell the user this in one short line.)

`:E;if(e){if(!n7()){if(o)return k(`(Running a local ${g}-effort review and applying its findings.)

`);if(BNn()){if(y.options?.isNonInteractiveSession){let x=vZr();if(x)return k(`(${x} Falling back to a local ${g}-effort review.)

`)}return k(`(ultra (cloud review) requires claude.ai account access this session doesn't have \u2014 see https://code.claude.com/docs/en/ultrareview. Falling back to a local ${g}-effort review.)

`)}return k(`(ultra (cloud review) isn't available in this environment \u2014 see https://code.claude.com/docs/en/ultrareview. Falling back to a local ${g}-effort review.)

`)}let E=y.options?.commands?.some((x)=>x.name==="ultrareview"&&Ta(x))??!1;if(o)return k(E?`(Claude can't launch the cloud review directly \u2014 type \`/code-review ultra --fix\` to review in the cloud and apply the findings locally when it completes. Running a local ${g}-effort review and applying its findings for now.)

`:`(Running a local ${g}-effort review and applying its findings.)

`);return k(E?`(Claude can't launch the cloud review directly \u2014 type \`/code-review ultra\` to run it. Falling back to a local ${g}-effort review for now.)

`:`(Claude can't launch the cloud review directly \u2014 the user can run \`claude ultrareview\` from a terminal to start it. Falling back to a local ${g}-effort review for now.)

`)}let T="typing a level (for example `/code-review high`) changes it",A=(E)=>w?`(${E} Open your report with one short line telling the user this, and that ${T}; that opening line reaches them with the findings.)

`:`(${E} Tell the user this in one short line as you begin, including that ${T}.)

`;if(u!==void 0){let E=`Ignoring unrecognized effort "${u}"; valid: ${se.join(", ")}. Using ${g}${f===g?", the level the user typed last time":""}.`;return k(f!==void 0?A(E):`(${E})

`)}if(f!==void 0){let E=`reusing ${f}, the level the user typed last time${g!==f?`; running at ${g} here`:""}`;return k(A(`No effort level given \u2014 ${E}.`))}return k("")}function Ho(e,o){let n=Ne(e),s=wt(n,o);if(s===void 0)return;let h=o?Vo(n,o):s,u=Me(o?.loopModel),f=qo(n,te[u][h].cell,o!==void 0&&pt(o)!==void 0,o),g=Yo({...f,ignored:n.maxFindingsIgnored},"you");return{value:ut(u,s),notice:`${n.unrecognizedLevel!==void 0?`Ignoring unrecognized effort "${n.unrecognizedLevel}"; valid: ${se.join(", ")}. `:""}Reusing ${s} effort, the level you typed last time${h!==s?`; running at ${h} here`:""}. Type a level like \`/code-review high\` to change it.${g?` ${g}${f.reused?" Pass `--max-findings default` to go back to the usual limit.":""}`:""}`}}function Ko(){Xu({name:cA,aliases:[sVl],moreAliases:()=>!ve()&&NJe()&&DUr()?["ship:review"]:[],menuDescription:"Review the current diff or a PR for bugs",subcommands:{ultra:"ultrareview"},description:Ai,whenToUse:xi,argumentHint:Ii,userInvocable:!0,getEffort(e,o){let{explicit:n}=Ne(e);if(n===void 0)return;return ut(Me(o?.loopModel),n)},getDefaultEffort:Ho,onUserTypedArgs(e,o){let{explicit:n,maxFindings:s}=Ne(e);if(n!==void 0)Ti(n,o.storageV5);if(s!==void 0){let h=s==="default"?void 0:s;Ye((u)=>u.codeReviewLastMaxFindings===h?u:{...u,codeReviewLastMaxFindings:h},o.storageV5)}return Ho(e,o)?.notice},getContext(e,o){if(o.skillInvokedBy==="user")Mo(o.session,e,ui(o));if(qd())return"inline";if(pt(o)!==void 0)return"inline";return"fork"},formatForegroundForkResult:io,getPromptForCommand:Ri})}var Oi="tengu_cinder_relay";function Ue(){let e=Ckl();if(e!==null)return e;let o=Ny();if(!o)return!1;let{value:n,source:s}=o.cachedWithSource(Oi,!1);if(s==="fallback")return n;return Rkl(n),n}var Ni=["git add *","git status *","git commit -m *"],zo=[`Bash(${T5r})`,`Bash(${Fao})`,`Bash(${A5r})`,...x0t(Ni)],$i=[...Yst([...zyn,...jyn]),...N6o()];async function Mi(e){let{commit:o}=await vAt(),n=y4(o),s=y4(e.trim());return`## Context

- Current git status: !\`git status\`
- Current git diff (staged and unstaged changes): !\`git diff HEAD --\`
- Current branch: !\`git branch --show-current\`
- Recent commits: !\`git log --oneline -10\`
${s?`
User guidance for this commit: ${s}
`:""}
## Git Safety Protocol

- NEVER update the git config
- NEVER run destructive git commands (push --force, reset --hard, checkout ., restore ., clean -f, branch -D) unless the user explicitly requests these actions
- NEVER skip hooks (--no-verify, --no-gpg-sign, etc) unless the user explicitly requests it
- NEVER force push to main/master; warn the user if they request it
- CRITICAL: Always create NEW commits rather than amending, unless the user explicitly requests a git amend. When a pre-commit hook fails, the commit did NOT happen \u2014 so --amend would modify the PREVIOUS commit, which may result in destroying work or losing previous changes. Instead, after hook failure, fix the issue, re-stage, and create a NEW commit
- When staging files, prefer adding specific files by name rather than using "git add -A" or "git add .", which can accidentally include sensitive files (.env, credentials) or large binaries
- Do not commit files that likely contain secrets (.env, credentials.json, .claude/settings.local.json, etc). Warn the user if they specifically request to commit those files
- If there are no changes to commit (i.e., no untracked files and no modifications), do not create an empty commit
- Never use git commands with the -i flag (like git rebase -i or git add -i) since they require interactive input which is not supported
- DO NOT push to the remote repository unless the user explicitly asks you to

## Your task

Based on the above changes, create a single git commit:

1. Analyze the changes and draft a commit message:
   - Look at the recent commits above to follow this repository's commit message style
   - Summarize the nature of the changes (new feature, enhancement, bug fix, refactoring, test, docs, etc.)
   - Ensure the message accurately reflects the changes and their purpose (i.e. "add" means a wholly new feature, "update" means an enhancement to an existing feature, "fix" means a bug fix, etc.)
   - Draft a concise (1-2 sentences) commit message that focuses on the "why" rather than the "what"${aad()}

2. Stage the relevant files and create the commit. To ensure good formatting, ALWAYS pass the commit message inline via a ${vc()?"HEREDOC":"here-string"}, never from a file or template (\`-F\`, \`--file\` and \`-t\` are refused while this skill runs):
${vc()?`\`\`\`
git commit -m "$(cat <<'EOF'
Commit message here.${n?`

${n}`:""}
EOF
)"
\`\`\``:`\`\`\`
git commit -m @'
Commit message here.${n?`

${n}`:""}
'@
\`\`\`
The closing \`'@\` MUST be at column 0 with no leading whitespace.`}

3. Run git status after the commit completes to verify it succeeded.

4. If the commit fails due to a pre-commit hook: fix the issue, re-stage, and create a NEW commit. Never use --amend or --no-verify to get past a failing hook.

You have the capability to call multiple tools in a single response. Stage and create the commit using a single message. Do not run additional commands to read or explore code beyond the git context above, and do not use any non-git tools for this task.`}function Xo(){Xu({name:oir,menuDescription:"Create a git commit",description:"Create a git commit. Use whenever you are about to create a commit, whether the user asked for one or it is a step in your current task \u2014 it gathers git context and applies the required commit workflow (message style, staging rules, attribution).",argumentHint:"[guidance]",allowedTools:zo,disallowedTools:$i,userInvocable:!0,isEnabled:()=>Ue(),progressMessage:"creating commit",async getPromptForCommand(e,o){let n=await Mi(e);return[{type:"text",text:await Fft(n,{...o,permissionLayers:[...o.permissionLayers??[],{kind:"allowed_tools",allowedTools:zo,ofRenderedCommand:!0}]},`/${oir}`)}]}})}function Jo(){}function Qo(){}function Zo(){return import("