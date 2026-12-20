// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-3thqhw9n.js
// Offset: 197663524
// Region: 197663554 to 197665053

");function l(a){let u=rr();TTr();let g=I(a.commands),C=be((m)=>{g.current=m},[]),S=I(()=>{throw Error("engine: queryParams called before REPL registered builder")}),k=be((m)=>{S.current=m},[]),[f]=y(()=>MAn({run:a9,queryParams:async(m)=>S.current(),commands:()=>NWt(g.current),models:()=>aYe(Oce()),unavailableModels:()=>aYe(css()),agents:()=>E1t(u.getState().agentDefinitions.activeAgents),account:Ufr(),outputStyle:Ljt(),mcpServers:()=>DAr(u.getState().mcp.clients),ambient:v$o,initialModel:()=>{let m=u.getState();return nn(m.mainLoopModelForSession??m.mainLoopModel??ZC())},initialPermissionMode:()=>$u(u.getState().toolPermissionContext.mode),hostOwnsPermissionMode:!0,hostOwnsModel:!0}));return D(()=>()=>f.close(),[f]),vTr(a.initialMessages),e(d,{...a,engine:f,onCommandsChange:C,onQueryParamsChange:k})}let{session:p,storageV5:r,credentials:c,fleetNudgeStore:R=new $Jt({storageV5:r})}=t,h=tEn(r);await P(r,c),await SWl({onHealthy:()=>aOl(r),storageV5:r});let M=ATr(p,t.initialState,(a)=>yVe(a,p,r,c));try{await i(o,e(n,{session:p,storageV5:r,messageQueue:h,store:M,fleetNudgeStore:R,sessionHooks:t.sessionHooks,writesExitHandoff:!0,getFpsMetrics:t.getFpsMetrics,stats:t.stats,keybindings:!1,children:e(l,{...s})}),p,r,c)}catch(a){throw await e0r().catch(()=>!1),a}}
export{nGi,Cpc};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{ree}from"