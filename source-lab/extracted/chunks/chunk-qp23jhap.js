// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-qp23jhap.js
// Offset: 199770229
// Region: 199770259 to 199770747

"),d=await p(o);if(d!==null)await m("org_pin"),a(`Error: ${d.message}`,w(d)?bTs:1);let c=await t();if(c){if(c.orgPolicyDenied)await s("allow_remote_control","cli_flag");await m(c.code),a(`Error: ${c.reason}`+r())}let g=l();if(g)await m("version_floor"),a(g);await i();let f=n();if(f!==null)await s("allow_remote_control","cli_flag"),await m("policy_denied"),a(`Error: ${f}`);return C}async function m(e){let[{logFeatureBadAsync:o},{flushAnalyticsBeforeExit:t}]=await Promise.all([import("