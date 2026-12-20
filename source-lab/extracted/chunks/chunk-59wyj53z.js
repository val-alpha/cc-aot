// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-59wyj53z.js
// Offset: 194071048
// Region: 194071078 to 194072964

";async function rY(r){let n=performance.now(),o=!1,e,a=ote(),i=!1;if(lVr())t("[mcp-policy-cold-start] waiting on remote managed-settings confirmation (the unverified cache holds managedMcpServers or lists a mod)"),e=performance.now(),await sm(),o=!0,i=!0;else if(!a&&!DMt());else if(r.hasDynamicMcpConfig||!r.pluginStateReliable||pe()||await m(r.storageV5)){if(a)t("[mcp-policy-cold-start] waiting on remote managed-settings load"),e=performance.now(),await MK(),o=!0;i=!0}else t("[mcp-policy-cold-start] skipped \u2014 no MCP server source visible");if(e!==void 0&&Cke("mcp_policy_settings_wait_ms")===void 0){let s=performance.now()-e,c=uso();hs("mcp_policy_settings_wait_ms",s,e);let d=c?"timed_out":ote()||lVr()?"load_failed":"ok";Q(d==="ok"?"info":"warn","mcp_policy_settings_wait",{waited_ms:Math.round(s),timed_out:c,outcome:d,...tIe()&&{stored_copy:"not_read"}})}if(ohn("settings",()=>!o?"not_awaited":uso()?"timed_out":"completed",{since:o?n:void 0}),i&&DMt()){if(t("[mcp-policy-cold-start] waiting on the policy-limits verdict (compliance taints feed config ${VAR} expansion)"),await bEo()==="timed_out")t("[mcp-policy-cold-start] policy-limits verdict did not land within the cold-start budget; loading MCP configs without it")}}async function m(r){for(let n of RCe)if(Object.keys(Ev(n,{expandVars:!1}).servers).length>0)return!0;if(Qrn())return!0;try{for(let{record:e}of L7o(lxt()))for(let[a,i]of Object.entries(e??{}))if((i===!0||Array.isArray(i))&&!sf(a))return!0;let{enabled:n,errors:o}=await ai(r);if(o.length>0)return!0;for(let e of n)if(!e.isBuiltin||e.mcpServers!==void 0&&Object.keys(e.mcpServers).length>0)return!0}catch{return!0}return Nm()}
export{rY};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Sr,Uk}from"