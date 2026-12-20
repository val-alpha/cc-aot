// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-5qwfywgy.js
// Offset: 242582209
// Region: 242582239 to 242582977

"),o=await r(await Vri(),{gitRoot:e.root,realRoot:e.root}).catch(()=>{return});if(o===void 0)return!1;return!("unavailable"in o)?C(o,e):B(e)}async function q(e,r){let o=await GKl(e.folder,e.description),s=await BGs(e,r.organization),i=c(s,r)&&o.kind==="needs-manifest";if(i&&!r.drafts)return QT("changed");let p=i&&await j(o);if(i&&!p)return QT("unwritten");let n=p?await BGs(e,r.organization):s;return c(n,r)||"kind"in n?n:QT("changed")}async function Q(e,r,o){let s=await wZi(e,r);return s!==void 0&&Ve(s)===o?s:void 0}var X=65535;var V=16;var Y=3;var G=(e)=>({os:Y,attrs:(e&X)<<V});function J(e,r){return e!==void 0&&r!==void 0?[[e.path,[r,G(e.mode)]]]:[]}var ee="1980-01-01T00:00:00";async function re(e){let{zipSync:r}=await import("