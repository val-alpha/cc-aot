// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-5x9xxrc5.js
// Offset: 178916525
// Region: 178916555 to 178918966

";var b$="ReadMcpResourceDirTool",A6d=`
List the direct children of a directory resource on an MCP server.
- server: The name of the MCP server to read from
- uri: The URI of the directory resource

Only usable against a server that has declared support for directory listing. The listing is not recursive.
`,C6d=`
List the direct children of a directory resource on an MCP server (\`resources/directory/read\`).

Parameters:
- server (required): The name of the MCP server to read from
- uri (required): The URI of the directory resource

The listing is not recursive. Each entry carries its own \`uri\`; subdirectories appear with mimeType "${nEo}" \u2014 call this tool again on a subdirectory's \`uri\` to descend.

Only usable against a server that has declared support for directory listing; other servers return an error.
`;var Nd="ReadMcpResourceTool",R6d=`
Reads a specific resource from an MCP server.
- server: The name of the MCP server to read from
- uri: The URI of the resource to read

Usage examples:
- Read a resource from a server: \`readMcpResource({ server: "myserver", uri: "my-resource-uri" })\`
`,x6d=`
Reads a specific resource from an MCP server, identified by server name and resource URI.

Parameters:
- server (required): The name of the MCP server from which to read the resource
- uri (required): The URI of the resource to read
`;
export{b$,A6d,C6d,Nd,R6d,x6d};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function n2n(e){let t=e.indexOf(":");if(t<=0)return;let d=e.slice(t+1);return d.endsWith("/SKILL.md")&&/^[A-Za-z][A-Za-z0-9+.-]*:./.test(d)?{server:e.slice(0,t),uri:d}:void 0}function Jko(e){return(e.denyMatchNames??[]).filter((t)=>t.includes(":"))}function P6d(e,t){let d;return e.map((n)=>{if(n.loadedFrom!=="mcp")return n;let i=Jko(n);if(i.length===0)return n;d??=new Set([...t.map((r)=>r.name),...e.map((r)=>r.name)]);let a=i.filter((r)=>r!==n.name&&d.has(r)),s=n.reservedLabels??[];if(a.length===s.length&&a.every((r,o)=>r===s[o]))return n;return{...n,reservedLabels:a.length===0?void 0:a}})}
export{n2n,Jko,P6d};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Jko}from"