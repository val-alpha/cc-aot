// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-pgf4v5v5.js
// Offset: 248387350
// Region: 248387380 to 248388323

";var o="anthropic/repoRulesReadHere",Axl={[o]:{v:1}},s=f(()=>u({[o]:Le({v:x(1)})})),n={repoRules:void 0};function SUe(r,e){if(!Oe(e)||!Object.hasOwn(e,o))return n;return s().safeParse(e).success?a(r):{refused:{cause:"repo_rules_ask_malformed",message:`${r} was not run: its request asks this server to read the repository's permission rules in a form that this server does not know. Retrying won't help.`}}}async function a(r){try{return await sm(),{repoRules:hPl(yPl())}}catch(e){return t(`The repo's permission rules could not be read: ${d(e)}`,{level:"error"}),{refused:{cause:"repo_rules_read_failed",message:`${r} was not run: this server could not read the repository's permission rules to judge it.`}}}}
export{Axl,SUe};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{St,Xfe,x_l}from"