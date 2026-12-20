// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-frrdpr1k.js
// Offset: 181699828
// Region: 181699858 to 181701167

";function v_(){return Bu().backgroundTasksDisabled||$je()}function $je(){return r.CLAUDE_CODE_DISABLE_BACKGROUND_TASKS||to()}function att(){let e=Bu();return e.backgroundShellsKeptElsewhere&&e.backgroundWaitAfterReplyMinutes===0||Tb()}function jxt(){return(Tb()||Bu().staysForBackgroundAgentAfterReply)&&!Wte()&&!Y3()}function Sbe(){let e=Bu();return e.backgroundTasksDisabled&&!e.backgroundShellsKeptElsewhere||$je()}function Zci(e){return Bu().mcpServerMovedForMessages===e&&!$je()}function Wte(){let e=Bu();return e.backgroundTasksDisabled&&e.backgroundLaunchRule===void 0||e.backgroundAgentLaunchDisabled||r.CLAUDE_CODE_DISABLE_BACKGROUND_TASKS||to()}function wbe(){return v_()||Bu().backgroundAgentLaunchDisabled}function Wxt(){let e=Bu();if(!e.foregroundAgentMovesAdmitted)return wbe();return e.backgroundAgentLaunchDisabled||r.CLAUDE_CODE_DISABLE_BACKGROUND_TASKS||to()}function uxd(){let e=Bu();return e.backgroundLaunchRule!==void 0&&!e.backgroundLaunchByDefault&&!Wte()}function vJo(){return Bu().backgroundLaunchByDefault&&!Wte()}
export{v_,$je,att,jxt,Sbe,Zci,Wte,wbe,Wxt,uxd,vJo};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{jIe,Pee,dr}from"