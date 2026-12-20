// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-3y5qpt98.js
// Offset: 248493289
// Region: 248493319 to 248494512

")).adoptEarlyDial(e):void 0)??h(e,s,void 0,n?.onDialFailed);if(n!==void 0)o(f,n.fd);Ht(async()=>f.stop())}function he(e){if(e===void 0||/[\s@/?#\\]/.test(e))return!1;try{return tS(new URL(`http://${e}`).hostname)}catch{return!1}}function W(e,s){if(!he(e.host)||e.hasOrigin)return 403;if(e.method==="GET"&&e.path==="/health")return"health";return j6(e.authorization,s)?void 0:401}async function Y(e,s,n){if(s==="POST"&&!n)await e.live?.transport.close();if(e.live!==void 0)return e.live.transport;let o={server:e.createServer(),transport:new M2s({sessionIdGenerator:()=>me()})};return o.transport.onclose=()=>{if(e.live===o)e.live=void 0,CAo(e.session.host,AAo)},e.live=o,await o.server.connect(o.transport),o.transport}function V(e){return{token:"",clientId:"",scopes:[],extra:{[Yvr]:e}}}function K(e,s){let n=t9n.of(e.host).started;if(n===void 0||s!=="POST")return L;n.postOpened();let o=!0;return()=>{if(o)o=!1,n.postClosed()}}function L(){}export{Pt as startMCPServerHttp};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Yvr,hTc,qMs}from"