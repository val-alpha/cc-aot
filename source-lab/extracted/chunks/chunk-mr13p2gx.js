// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-mr13p2gx.js
// Offset: 186296939
// Region: 186296969 to 186297417

";function Suo(){return o()!==null}function o(){if(r.CLAUDE_CODE_DISABLE_AGENT_VIEW)return"is disabled by CLAUDE_CODE_DISABLE_AGENT_VIEW";if(Z2()?.settings.disableAgentView===!0)return"is disabled by the 'disableAgentView' setting";return null}function GI(){return!Suo()}var s="tengu_fleetview_simple";function yPa(){return r.CLAUDE_CODE_FLEETVIEW_SIMPLE||S(s,!1)}async function wuo(e={}){if(Z2()===null){let{getSettingsWithErrors:t}=await import("