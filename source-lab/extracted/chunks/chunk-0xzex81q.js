// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-0xzex81q.js
// Offset: 198941479
// Region: 198941509 to 198949196

");return[{type:"text",text:Ld(e).content.trimStart()}]}})}function Bt(){}var Ht=5,Gt=30,vs=`After you finish implementing the change:
1. **Code review** \u2014 Invoke the \`${Un}\` tool with \`skill: "code-review"\` to find correctness bugs (it reports findings; it does not edit code). Fix any findings it surfaces before continuing.
2. **Run unit tests** \u2014 Run the project's test suite (check for package.json scripts, Makefile targets, or common commands like \`npm test\`, \`bun test\`, \`pytest\`, \`go test\`). If tests fail, fix them.
3. **Test end-to-end** \u2014 Follow the e2e test recipe from the coordinator's prompt (below). If the recipe says to skip e2e for this unit, skip it.
4. **Commit and push** \u2014 Commit all changes with a clear message, push the branch, and create a PR with \`gh pr create\`. Use a descriptive title. If \`gh\` is not available or the push fails, note it in your final message.
5. **Report** \u2014 End with a single line: \`PR: <url>\` so the coordinator can track it. If no PR was created, end with \`PR: none \u2014 <reason>\`.`;function bs(e,o){return`# Batch: Parallel Work Orchestration

You are orchestrating a large, parallelizable change across this codebase.

## User Instruction

${e}

## Phase 1: Research and Plan (Plan Mode)

Call the \`${lD}\` tool now to enter plan mode, then:

1. **Understand the scope.** Launch one or more subagents (in the foreground \u2014 you need their results) to deeply research what this instruction touches. Find all the files, patterns, and call sites that need to change. Understand the existing conventions so the migration is consistent.

2. **Decompose into independent units.** Break the work into ${Ht}\u2013${Gt} self-contained units. Each unit must:
   - Be independently implementable in an isolated git worktree (no shared state with sibling units)
   - Be mergeable on its own without depending on another unit's PR landing first
   - Be roughly uniform in size (split large units, merge trivial ones)

   Scale the count to the actual work: few files \u2192 closer to ${Ht}; hundreds of files \u2192 closer to ${Gt}. Prefer per-directory or per-module slicing over arbitrary file lists.

3. **Determine the e2e test recipe.** Figure out how a worker can verify its change actually works end-to-end \u2014 not just that unit tests pass. Look for:
   - A \`claude-in-chrome\` skill or browser-automation tool (for UI changes: click through the affected flow, screenshot the result)
   - A \`tmux\` or CLI-verifier skill (for CLI changes: launch the app interactively, exercise the changed behavior)
   - A dev-server + curl pattern (for API changes: start the server, hit the affected endpoints)
   - An existing e2e/integration test suite the worker can run

   If you cannot find a concrete e2e path, use the \`${tr}\` tool to ask the user how to verify this change end-to-end. Offer 2\u20133 specific options based on what you found (e.g., "Screenshot via chrome extension", "Run \`bun run dev\` and curl the endpoint", "No e2e \u2014 unit tests are sufficient"). Do not skip this \u2014 the workers cannot ask the user themselves.

   Write the recipe as a short, concrete set of steps that a worker can execute autonomously. Include any setup (start a dev server, build first) and the exact command/interaction to verify.

4. **Write the plan.** In your plan file, include:
   - A summary of what you found during research
   - A numbered list of work units \u2014 for each: a short title, the list of files/directories it covers, and a one-line description of the change
   - The e2e test recipe (or "skip e2e because \u2026" if the user chose that)
   - The exact worker instructions you will give each agent (the shared template)

5. Call \`${Ck}\` to present the plan for approval.

## Phase 2: Spawn Workers (After Plan Approval)

Once the plan is approved, spawn one background agent per work unit using the \`${_t}\` tool. **All agents must use \`isolation: "worktree"\` and \`run_in_background: true\`.** Launch them all in a single message block so they run in parallel.

For each agent, the prompt must be fully self-contained. Include:
- The overall goal (the user's instruction)
- This unit's specific task (title, file list, change description \u2014 copied verbatim from your plan)
- Any codebase conventions you discovered that the worker needs to follow
- The e2e test recipe from your plan (or "skip e2e because \u2026")
- The worker instructions below, copied verbatim:

\`\`\`
${vs}
\`\`\`

Use \`subagent_type: "general-purpose"\` unless a more specific agent type fits.
${o}
## Phase 3: Track Progress

After launching all workers, render an initial status table:

| # | Unit | Status | PR |
|---|------|--------|----|
| 1 | <title> | running | \u2014 |
| 2 | <title> | running | \u2014 |

As background-agent completion notifications arrive, parse the \`PR: <url>\` line from each agent's result and re-render the table with updated status (\`done\` / \`failed\`) and PR links. Keep a brief failure note for any agent that did not produce a PR.

When all agents have reported, render the final table and a one-line summary (e.g., "22/24 units landed as PRs").
`}var ks="The `/batch` command runs each agent in its own isolated worktree, and none can be created here: this directory is not in a git repository and no WorktreeCreate hook is configured. Run `/batch` from inside a git repository, or configure WorktreeCreate and WorktreeRemove hooks in settings.json for another version-control system.";function Cs(){let e="Say so in every worker prompt, and when you copy the worker instructions, replace step 4 with: commit and publish the change with this project's own version-control commands, and end with `PR: none \u2014 <what was published instead>` when no pull request can be opened.";return`
## Version control

This directory is not a git repository: worker worktrees come from a ${iS()?"mod or hook":"WorktreeCreate hook"}, so \`isolation: "worktree"\` works as above, but git and \`gh\` commands do not. ${e} In Phase 3, a worker that reports what it published instead of a PR URL counts as done; show that report in the PR column.
`}var Ss=`Provide an instruction describing the batch change you want to make.

Examples:
  /batch migrate from react to vue
  /batch replace all uses of lodash with native equivalents
  /batch add type annotations to all untyped function parameters`;function Wt(){Xu({name:"batch",menuDescription:"Plan a large change; background agents each open a PR",description:"Research and plan a large-scale change, then execute it in parallel across 5\u201330 isolated worktree agents that each open a PR.",whenToUse:"Use when the user wants to make a sweeping, mechanical change across many files (migrations, refactors, bulk renames) that can be decomposed into independent parallel units.",argumentHint:"<instruction>",userInvocable:!0,disableModelInvocation:!0,async getPromptForCommand(e){let o=e.trim();if(!o)return[{type:"text",text:Ss}];let n=Ns(ue())!==null;if(!n&&!FWt()){let s=Bdn();return[{type:"text",text:s===void 0?ks:`The \`/batch\` command runs each agent in its own isolated worktree, and none can be created here: this directory is not in a git repository. ${s}`}]}return[{type:"text",text:bs(o,n?"":Cs())}]}})}function qt(e,o){e.onChangeDynamicMcpConfig?.((s)=>({...s,[ha]:o.client.config}));let n=e.session.mcpSessionWiring.connections();if(!n){t("[claude-in-chrome] no MCP connections owner on this session; the browser tools land on the next reconcile");return}n.adoptServer(ha,o,{asked:!0})}var Yt=2000,Es=30000,_s=5000,Ts=15000,As=45000,xs=5000,Is=5;function Vt(){return import.meta.require("