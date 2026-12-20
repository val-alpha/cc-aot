// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-1mbc3a3h.js
// Offset: 222727618
// Region: 222727648 to 222728443

"),d=0,o,h=!1;try{return i(e,{onRegExp:(m)=>{if(d+=ee(m),d>B)throw new xqe(Z)},onToken:(m)=>{if(l?.push(m.end),h)s?.add(m.start);h=m.type==="("&&(o?.type!=="name"||o.end!==m.start||/^(of|yield)$/.test(e.slice(o.start,o.end))),o=m},sourceType:"script",allowAwaitOutsideFunction:!0,allowReturnOutsideFunction:!0})}catch(m){if(!(m instanceof SyntaxError)||!("loc"in m)||typeof m.loc!=="object"||m.loc===null||!("line"in m.loc)||!("column"in m.loc)||typeof m.loc.line!=="number"||typeof m.loc.column!=="number")throw m;let{line:w,column:x}=m.loc,E=` (${w}:${x})`;throw new xqe(m.message.endsWith(E)?m.message.slice(0,-E.length):m.message,{line:w,column:x})}}function X(e){if(e>J6n)throw SyntaxError("REPL: a function can take 1,000 parameters at most.")}function RKs(e,s){let l=import.meta.require("