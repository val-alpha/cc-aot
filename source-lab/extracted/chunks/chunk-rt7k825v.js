// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-rt7k825v.js
// Offset: 199485299
// Region: 199485329 to 199486834

";var s=1500;function oen(n){if(!n||n.length===0)return"";return n.map((e)=>{let i=`${e.id??e.label}:${e.doneAt??"-"}:${e.failed?"x":""}`;return e.kind==="todo"?`${i}:${e.startedAt??"-"}`:i}).join("|")}function hto(){let{tasks:n,queued:e,kinds:i,drainableMonitors:o,wake:t}=gto();return{tasks:n,queued:e,kinds:i,...o!==void 0&&{drainableMonitors:o},...t!==void 0&&{wake:t}}}function hoa(n){if(n.items.length<=s){MY().publishInFlightSnapshot(n);return}let e=n.items.filter((t)=>t.doneAt===void 0&&!t.failed),i=new Set([...["shell","agent"].flatMap((t)=>n.items.find((r)=>r.kind===t&&r.doneAt===void 0)??[]),...e.filter((t)=>t.kind!=="workflow"&&t.kind!=="todo"),...e,...n.items.filter((t)=>t.kind==="todo"),...n.items]),o=new Set([...i].slice(0,s));MY().publishInFlightSnapshot({...n,items:n.items.filter((t)=>o.has(t))})}function gto(){let n=MY().inFlightSnapshot,e=nf().length;if(e===0)return{...n};let i=d();return{...n,tasks:n.tasks+e,kinds:[...n.kinds,"session_cron"],...i!==void 0&&{wake:i}}}function d(){let n=nf().find((e)=>e.kind==="loop");if(n===void 0)return;return{at:n.scheduledFor,reason:n.reason,fires:FIo(),...n.keepalive&&{keepalive:!0}}}function m6l(n){let e=MY().inFlightSnapshotChanged.subscribe(n),i=Dbt(()=>{try{n()}catch{}});return()=>{e(),i()}}
export{oen,hto,hoa,gto,m6l};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{j,nf}from"