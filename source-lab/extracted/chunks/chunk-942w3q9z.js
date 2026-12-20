// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-942w3q9z.js
// Offset: 244950638
// Region: 244950668 to 244952722

";import{lstat as d}from"fs/promises";import{isAbsolute as p}from"path";var h="getDiagnostics",tpa="claude-vscode",g=/^Claude Code .+ MCP$/,C=["vscode-notebook-cell","vscode-scm","vscode-interactive-input"],E=4,w=f(()=>P(zn({uri:n()})));function EQl(e,t){return t===h&&(e.name===tpa||e.name===wfe&&g.test(e.serverInfo?.name??""))}async function vQl(e,t,o){let[s]=Array.isArray(e)?e:[],i=w().safeParse(qe(s?.type==="text"?s.text:void 0,!1)).data;if(i===void 0)return"The editor\u2019s answer is left out: it could not be checked against the limits on reading files.";let l=[];for(let c of i)if(!await R(c.uri,t))l.push(c);let u=await o([{type:"text",text:_(l)}]),m=i.length-l.length;if(m===0)return u;let a=`Left out: ${m} ${O(m,"file")} that this session may not read or could not check.`;return Array.isArray(u)?[...u,{type:"text",text:a}]:`${u}
${a}`}async function R(e,t){let[,o="",s="",i=""]=/^([\w+.-]+):(?:\/\/([^/]*))?([^?#]*)/.exec(e)??[];if(o==="untitled"||C.includes(o)&&!s&&!i.startsWith("/"))return!1;let l=M(s===""||o!=="file"&&/[+:]/.test(s)?i:`//${s}${i}`),u=l===void 0?[]:x(l),m=!1;for(let a of u){if(!p(a)||URe(a,t.trustedNetworkDirectories)||iHe(a,t.trustedNetworkDirectories))return!0;let c=Fs(a);if(c.unresolved||c.endsUnexamined===!0&&!lr(a)&&!wR(a)||qO(a,t,c.spellings))return!0;if(c.endsUnexamined===!0||!await d(c.landing).then(()=>!1,Y)){if(m=!0,bz(c.landing,t))return!0}}return!m}function x(e){let[t="",...o]=e.split(/(?=%23|%3F)/);return o.length>E?[]:o.reduce((s,i)=>s.flatMap((l)=>[l+i,l+decodeURIComponent(i.slice(0,3))+i.slice(3)]),[t])}function M(e){let t=e.replace(/^\/(?=[a-z]:)/i,"");if(v()==="windows")return t;let[,o,s]=/^\/\/wsl(?:\$|\.localhost)\/([^/]+)(\/.*)/is.exec(t)??[];if(o!==void 0)return o.toLowerCase()===r.WSL_DISTRO_NAME?.toLowerCase()?s:void 0;return v()==="wsl"&&gHe(t)||t}
export{tpa,EQl,vQl};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Ly}from"