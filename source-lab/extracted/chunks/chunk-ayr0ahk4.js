// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-ayr0ahk4.js
// Offset: 213033767
// Region: 213033797 to 213034402

";import{types as u}from"util";function s(){let{stack:e}=Error();if(typeof e!=="string"||Error.stackTraceLimit<8)return"unread";return e.includes("processTicksAndRejections")?"tick":"clean"}async function hBe(){await void 0;let e=s();while(e!=="clean")await si(),e=e==="tick"?s():"clean"}function QZt(e){hBe().then(e)}function a(e,t){if(s()==="clean")e(t);else QZt(()=>e(t))}function jna(e){if(!u.isPromise(e)||Object.getPrototypeOf(e)!==Promise.prototype)return e;return{__proto__:null,then:Object.setPrototypeOf((r,o)=>{e.then((n)=>a(r,n),(n)=>a(o,n))},null)}}function N1o(e){let t=import.meta.require("