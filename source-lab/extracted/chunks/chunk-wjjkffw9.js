// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-wjjkffw9.js
// Offset: 181784522
// Region: 181784552 to 181785009

");if(r())return;let u=new f(t);if(a.isSpare)a.atClaim=u.read();else{let i=l();i[n.guest_steal_ms]=u.readGuestStealMs(),a.atStart=i}a.meter=u,a.oneIn=s,a.keepUp=setInterval(MRo,_),a.keepUp.unref()}catch(s){if(a.isSpare)g(s)}}function cpl(){return a.atStart}function upl(){return a.atClaim}function MRo(){try{return a.meter?.read()}catch(e){g(e);return}}function g(e){if(a.isFailureLogged)return;a.isFailureLogged=!0;try{let{logError:t}=import.meta.require("