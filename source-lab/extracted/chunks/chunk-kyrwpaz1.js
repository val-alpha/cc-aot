// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-kyrwpaz1.js
// Offset: 193545276
// Region: 193545306 to 193548666

";var m=2,u=2,b=36,C=30,D=4;function h(t,n){let o=Math.max(n,1),e=[];for(let s of t.split(`
`)){if(/^\s+\S/.test(s)){e.push(s);continue}let r=s.match(/\s*\S+/g);if(!r){e.push("");continue}let i="",a=0,g=!1;for(let p of r){let c=se(p);if(!g)i=p,a=c,g=!0;else if(a+c<=o)i+=p,a+=c;else{e.push(i);let d=p.replace(/^\s+/,"");i=d,a=se(d)}}e.push(i)}return e.join(`
`)}function f(t,n,o,e){let s=" ".repeat(m);if(!n)return s+t;let r=se(t);if(n.includes(`
`)){let c=r<=o?cu(" ",o-r+u):" ".repeat(u);return(s+t+c+n).replace(/\n/g,`
`+s)}let i=e-m-o-u;if(r<=o&&i>=C){let c=cu(" ",o-r+u),d=" ".repeat(m+o+u),S=h(n,i);return s+t+c+S.replace(/\n/g,`
`+d)}let a=" ".repeat(m+D),g=e-m-D,p=h(n,g);return s+t+`
`+a+p.replace(/\n/g,`
`+a)}function l(t,n,o){if(o.length===0)return;t.push(n,...o,"")}function E(t,n){let o=n.helpWidth||80,e=Math.min(n.padWidth(t,n),b),s=[`Usage: ${n.commandUsage(t)}`,""],r=n.commandDescription(t);if(r.length>0)s.push(h(r,o),"");return l(s,"Arguments:",n.visibleArguments(t).map((i)=>f(n.argumentTerm(i),n.argumentDescription(i),e,o))),l(s,"Options:",n.visibleOptions(t).map((i)=>f(n.optionTerm(i),n.optionDescription(i),e,o))),l(s,"Commands:",n.visibleCommands(t).map((i)=>f(n.subcommandTerm(i),n.subcommandDescription(i),e,o))),s.join(`
`)}function zye(){let t=(n)=>n.long?.replace(/^--/,"")??n.short?.replace(/^-/,"")??"";return{sortSubcommands:!0,formatHelp:E,compareOptions:(n,o)=>t(n).localeCompare(t(o))}}
export{zye};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
class MTe extends Error{name="InvalidArgumentError"}class Si{flags;description;short;long;required=!1;optional=!1;variadic;negate;hidden=!1;mandatory=!1;defaultValue;presetValue;argChoices;conflictingKeys;impliedValues;parseArg;#e;constructor(e,t=""){this.flags=e;this.description=t;let n=e.length,i=-1,o=e.length;for(let s=e.length-1;s>=0;s--)switch(e.charAt(s)){case"<":this.required=!0;break;case"[":this.optional=!0;break;case" ":case",":case"|":if(s+1<n)i=s+1,o=n;n=s}let r=e.slice(0,n);if(i>0&&!"<[".includes(e.charAt(i)))this.short=r,this.long=e.slice(i,o);else if(n===2&&r[0]==="-"&&r!=="--")this.short=r;else this.long=r;let a=e.length-4;this.variadic=(e.startsWith("...>",a)||e.startsWith("...]",a))&&/\w/.test(e.charAt(a-1)),this.negate=(this.long??"").slice(0,5)==="--no-"}name(){let{long:e,short:t=""}=this;return e?.slice(e.startsWith("--")?2:0)??t.slice(1)}attributeName(){return this.#e??=this.name().replace(/^no-/,"").replace(/-(.)/g,(e,t)=>t.toUpperCase()),this.#e}default(e){return this.defaultValue=e,this}preset(e){return this.presetValue=e,this}argParser(e){return this.parseArg=e,this}choices(e){let t=[...e];return this.argChoices=t,this.parseArg=(n)=>{if(!t.includes(n))throw new MTe(`Allowed choices are ${t.join(", ")}.`);return n},this}makeOptionMandatory(){return this.mandatory=!0,this}hideHelp(e=!0){return this.hidden=e,this}conflicts(e){return this.conflictingKeys=[...this.conflictingKeys??[],e],this}implies(e){return this.impliedValues={...this.impliedValues,...e},this}}
export{MTe,Si};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{t}from"