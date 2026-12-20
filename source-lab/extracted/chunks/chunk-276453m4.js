// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-276453m4.js
// Offset: 201485535
// Region: 201485565 to 201487200

";import{stat as s}from"fs/promises";import{homedir as l}from"os";import{join as c}from"path";async function u(e,a){await Ye((r)=>({...r,appleTerminalSetupInProgress:!0,appleTerminalBackupPath:e}),a)}async function wFo(e){await Ye((a)=>({...a,appleTerminalSetupInProgress:!1}),e)}function p(){let e=ye();return{inProgress:e.appleTerminalSetupInProgress??!1,backupPath:e.appleTerminalBackupPath||null}}function bFo(){return c(l(),"Library","Preferences","com.apple.Terminal.plist")}async function yFl(e){let a=bFo(),r=`${a}.bak`;try{let{code:n}=await vt("defaults",["export","com.apple.Terminal",a]);if(n!==0)return null;try{await s(a)}catch{return null}return await vt("defaults",["export","com.apple.Terminal",r]),await u(r,e),r}catch(n){if(yn(n))return t(`backupTerminalPreferences: fs inaccessible: ${n}`),null;return i(n),null}}async function sMr(e){let{inProgress:a,backupPath:r}=p();if(!a)return{status:"no_backup"};if(!r)return await wFo(e),{status:"no_backup"};try{await s(r)}catch{return await wFo(e),{status:"no_backup"}}let n=!1;try{let{code:o}=await vt("defaults",["import","com.apple.Terminal",r]);if(o!==0)return{status:"failed",backupPath:r};return n=!0,await vt("killall",["cfprefsd"]),await wFo(e),{status:"restored"}}catch(o){if(yn(o))t(`checkAndRestoreTerminalBackup: fs inaccessible: ${o}`);else i(o);return await wFo(e),n?{status:"restored"}:{status:"failed",backupPath:r}}}
export{wFo,bFo,yFl,sMr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{se,VHt,lPs}from"