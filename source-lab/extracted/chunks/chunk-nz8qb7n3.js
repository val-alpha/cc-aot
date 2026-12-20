// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-nz8qb7n3.js
// Offset: 208303706
// Region: 208303736 to 208304667

";var vct={accepted:"Allowed",declined:"Not allowed",unset:"Not asked yet"},t="Turned off by your organization's settings (remoteTools.allowUnattendedServing)",o="Turned off in your user settings (remoteTools.allowUnattendedServing: false in ~/.claude/settings.json) \u2014 remove it there to re-enable";function BGo(){return o6s()==="user"?o:t}function fWr(e){return QMe()!=="unset"||r6s()||e}function pWr(){return QMe()==="accepted"||r6s()}async function mWr(e){if(e==="accepted"&&_9())return"forbidden";let n=e==="accepted"?"accepted":QMe()==="accepted"?"revoked":"declined";if(!await qqe(e))return"not_saved";return l("tengu_served_unattended_consent",{action:p(n),surface:w("cli")}),"saved"}
export{vct,BGo,fWr,pWr,mWr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{r}from"