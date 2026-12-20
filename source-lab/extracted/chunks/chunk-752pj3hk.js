// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-752pj3hk.js
// Offset: 181217199
// Region: 181217229 to 181219214

";var sKt=(o)=>o.filter((e)=>!sf(e.args.pluginStorageId)).map((e)=>e.name);function UQo(o,e){let{calls:s}=o.args.scan,p=[],m=Mln.interfaces().filter(({name:r,methods:f})=>p.some((i)=>i.startsWith(`${r}.`))?f.some((i)=>s.includes(`${r}.${i}`)):s.some((i)=>i.startsWith(`${r}.`))).map(({owner:r})=>r);return e.filter((r)=>r!==o&&m.includes(r.name))}var W$n=pMd.emit;function u(o){return o.owner===void 0?{name:o.name,methods:[...o.methods],suppressedBy:o.suppressedBy}:{name:o.name,methods:[...o.methods],owner:o.owner}}var n=(o)=>({name:o.name,events:[...o.events],calls:[...o.calls],tier:o.tier,generation:o.generation});var iKt=(o)=>Mln.plugins().flatMap((e)=>{let s=e.events.find((p)=>yH(p,o));if(s===void 0)return[];return[{plugin:e.name,tier:e.tier,hook:s,generation:e.generation}]});var x=()=>Mln.plugins().map(n);var jwc=(o)=>Mln.setInterfaces(o.map(u));function Wwc(o){Mln.setPlugins(o.map(n)),fMd.emit(x())}var Gwc=(o)=>Mln.setRenderSites(o.map((e)=>({...e})));var WUa=pMd.subscribe;export{sKt,UQo,W$n,iKt,jwc,Wwc,Gwc,WUa};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var ZS="mcp_send_message",Z_s="idle_compact",o=Symbol("markedNotification");function aEe(_){let{origin:N,show_to_auto_mode:t}=Object(_);return N==="mcp_send_message"&&t===!0}function cYd(_){return aEe(_)?{[o]:_}:{}}function FMt(_){return o in _?{markedNotification:_[o]}:{}}var Sze="slack_bot",$ue="hearth_agent",dcr="slack_human",ccr="teams_human",P2n="owner_relay",aae="hearth_human",eys="amb_human",tys="discord_human",nys="slack_owner_ping",O2n="voice_call_talk",I2n="web_human";
export{ZS,Z_s,aEe,cYd,FMt,Sze,$ue,dcr,ccr,P2n,aae,eys,tys,nys,O2n,I2n};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Bl}from"