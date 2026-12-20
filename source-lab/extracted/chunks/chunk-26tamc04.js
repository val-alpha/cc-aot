// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-26tamc04.js
// Offset: 240052725
// Region: 240052755 to 240053585

";var uFs="https://clau.de/chrome/permissions",m={install:V4,reconnect:mxt,permissions:uFs};async function nCc({mcpClients:i,atStartup:a}){let l=await cbe().catch((e)=>(t(`[Claude in Chrome] Extension detection failed: ${e instanceof Error?e.message:String(e)}`,{level:"error"}),!1)),o=ye(),n=i.some((e)=>e.name===ha&&e.type==="connected"),s=o.chromeExtension?.pairedDeviceName;return{allowed:_W(),subscriber:Ot(),wsl:r.isWslEnvironment(),installed:l,connected:n,...n&&s&&{paired_browser:s},enabled_by_default:o.claudeInChromeDefaultEnabled??!1,at_startup:await a(o.claudeInChromeDefaultEnabled===!0),urls:{...m}}}
export{uFs,nCc};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import"