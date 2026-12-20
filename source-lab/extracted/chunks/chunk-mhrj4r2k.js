// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-mhrj4r2k.js
// Offset: 243384493
// Region: 243384523 to 243385324

");await ie(c().catch(()=>null),I)}if(n.isSandboxRequired())return await rn("cli_mcp_serve","cli_mcp_serve_sandbox_required_unavailable"),Ss(`Error: sandbox required but unavailable: ${k}
  Refusing to start without a working sandbox (see sandbox.failIfUnavailable).`);let e=n.isSandboxRequirementSetAsideInHostedWorker();if(e)await qs("sandbox_init","fail_if_unavailable_set_aside",{cause:p(n.sandboxRequirementAdminSource())});process.stderr.write(`
\u26A0 Sandbox disabled: ${k}
  Commands will run WITHOUT sandboxing. Network and filesystem restrictions will NOT be enforced.
`+(e?`  ${Gun}

`:`
`))}else{if(n.canMaskCredentialWarningFire())n.checkDependencies();let e=n.getMaskCredentialWarning();if(e)process.stderr.write(`
\u26A0 ${e}

`);let{warnOfDeniesOnAnotherHostOnStderr:c}=await import("