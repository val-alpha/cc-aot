// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-g2tb7rdx.js
// Offset: 207859253
// Region: 207859283 to 207860624

"),F=await P(u,f,!0,r,{settingsStillOn:"remove-anyway",askedBy:"claude-code"});l("tengu_plugin_delisted_enforcement",{outcome:F.success?w("uninstalled"):w("uninstall-failed"),scope:p(f),...!F.success&&{error_kind:p(zbe(F.message))},...r6(u,Y_())})}catch(P){t(`Failed to auto-uninstall delisted plugin ${u} from ${f}: ${d(P)}`,{level:"error"}),l("tengu_plugin_delisted_enforcement",{outcome:w("uninstall-failed"),scope:p(f),error_kind:p(zbe(P)),...r6(u,Y_())})}}await j(u,r),o.push(u)}}catch(c){t(`Failed to check for delisted plugins in "${e}": ${d(c)}`,{level:"warn"}),l("tengu_plugin_delisted_enforcement",{outcome:w("scan-failed"),error_kind:p(zbe(c)),_PROTO_marketplace_name:e,is_official_marketplace:zh(e)})}return o}async function T0r(r){if(!vMt()||Qot())return null;let n=wU(),s=await Su(r),a=Object.keys(Ct().extraKnownMarketplaces??{}).filter((e)=>!Object.hasOwn(n,e)&&!Object.hasOwn(s,e)),o=a[0];if(o===void 0)return null;return a.length===1?`Skipped marketplace "${et(o,13)}". If main has it, run Claude there once.`:`Skipped ${a.length} marketplaces. If main has them, run Claude there once.`}
export{dWs,fGl,pXi,J$o,T0r};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{zt}from"