// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-feas6kjz.js
// Offset: 187422810
// Region: 187422840 to 187423292

");await Qe.repointTaskOutputSymlinks(Me,ze)}catch(Qe){i(Qe)}}finally{spn(g.sessionFilePath??h),await g.endTranscriptRelocation()}}function S8r(e,o){if(Gk(e)||FA(e))t(`${o}: transcript relocation failed (${k(e)}): ${d(e)}`,{level:"error"});else i(e);CA(wp().writerHealth,"relocate",e)}async function vdt(e){let o=`${e}.superseded-${Date.now()}`;try{await lY(e,o)}catch(g){if(Y(g))return;throw g}let{isRetentionExemptionDisabled:s}=import.meta.require("