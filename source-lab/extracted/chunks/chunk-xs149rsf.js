// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-xs149rsf.js
// Offset: 195869514
// Region: 195869544 to 195871463

");e=await o()}catch{return a("artifact_publish","chart_bundle_unreadable"),null}if(Ns(e)!==null)return a("artifact_publish","chart_bundle_unsafe"),null;if(YWn(xr)!==null)return a("artifact_publish","chart_init_unsafe"),null;let s=`
<script>`+e+`</script>
<script>`+xr+`</script>
`;if(!Tr(s))return a("artifact_publish","chart_block_unstrippable"),null;return Bfs+s+Ybi}function Ds(e){return YWn(e)}var Bs=8;function zs(e){return`${qbi}${e}-->`}var $r=4194304;function Or(e,s=0){return e[0]===`
`&&Wfs(e,1)>0&&e.endsWith(`</script>
`)&&!e.includes(qbi)&&xir(e)===s}var js=2,Mr={beginPrefix:qbi,end:mYa,lenDigitsMax:Bs,maxSpan:$r,openTags:js,validate:Or},Hs=50000,Us=250000,Vs=4096;function Fr(e){if(!/language-/i.test(e))return!1;let s=e.toLowerCase(),o=0;for(;;){if(o=s.indexOf("<code",o),o<0)return!1;let l=s[o+5];if(l===void 0)return!1;if(!Xbi.has(l)){o+=5;continue}let h=Math.min(o+Vs,s.length),g=h;for(let w=o+5;w<h;w++)if(s[w]===">"){g=w;break}let b=s.slice(o+5,g);for(let w of b.matchAll(/language-([\w.+#-]+)/g)){let y=H(w,1);if(Object.prototype.hasOwnProperty.call(W5t,y)||Object.prototype.hasOwnProperty.call(gVn,y))return!0}o=g}}function Ws(){return`(function(){
if(typeof hljs==='undefined')return;
var budget=${Us};
var codes=Array.prototype.slice.call(document.querySelectorAll('pre>code'));
for(var i=0;i<codes.length;i++){
var el=codes[i];
if(el.hasAttribute('data-claude-hljs-claimed'))continue;
var m=/(?:^|\\s)language-(\\S+)/.exec(el.className||'');
if(!m||!hljs.getLanguage(m[1]))continue;
if(el.children.length)continue;
var src=(el.textContent||'').replace(/\\n$/,'');
if(src.length>${Hs}||src.length>budget)continue;
budget-=src.length;
el.setAttribute('data-claude-hljs-claimed','1');
try{
var res=hljs.highlight(src,{language:m[1],ignoreIllegals:true});
el.innerHTML=res.value;
el.classList.add('hljs');
}catch(e){}
}
})();`}async function Lr(){let e;try{let{loadHljsBundleJs:g}=await import("