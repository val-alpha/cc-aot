// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-tgpf61y4.js
// Offset: 185471441
// Region: 185471471 to 185472523

";var m=["user","project","local","agent"];function s(o,e){let{mcpInfo:n}=o;if(n===void 0)return!1;let r=n.effectiveMaxPermission;if(r===void 0?Ler(n.serverId)==="blocked":r==="blocked"&&p(n))return!0;let i=e?.();if(i===void 0)return!1;let{mcpServerPolicy:c}=i.alwaysDenyRules,l={...xke(i.alwaysDenyRules),...f(n)&&{mcpServerPolicy:c}};return Xo({...i,alwaysDenyRules:l},o)!==null}function p(o){return o.cliOwned!==!0&&o.artifactsServer!==!0&&!t(o)}function t(o){return o.pluginSource!==void 0||m.includes(o.scope)}function f(o){let e=o.serverProvenance==="connector"&&(o.serverType==="http"||o.serverType==="sse");return(o.effectiveMaxPermission===void 0||t(o))&&!e}var l$n=(o,e,n)=>s(o,n)?{ceiling:"deny"}:wT(o,e)?{ceiling:"ask"}:{};var qI=(o,e)=>({tool:Ph(o.name),ceiling:l$n(o,void 0,e).ceiling,isCeilingUnread:void 0});export{l$n,qI};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Ne,A,d,k}from"