// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-nhq96m61.js
// Offset: 193229167
// Region: 193229197 to 193229944

"),h=Bxs();if(h===null)return!1;let R="Remote settings: Not saved, because the organization sign-in has ended",y=I$i(o,O$i(o,!0,g));if(y.length>0)t(`Remote settings: Until it has fetched the settings, the next start will lack these, in whole or in part: ${y.join(", ")}`,{level:"warn"});let v=b$i(e);try{await Tt(Pt(h),{recursive:!0,mode:448}),await OA(h,_({organizationUuid:e,settings:o,fetchedAt:Date.now(),...v.length>0&&{pluginLocksByUrl:v}},null,2),{mode:384,flush:!0,beforePublish:()=>f()===e});let E=await u(),k=E===Di||await dVr(E);return t(k?`Remote settings: Saved to ${h}`:R),k}catch(E){t(E instanceof s3n?R:`Remote settings: Failed to save - ${d(E)}`)}}return!1}async function dVr(e){{let{readSignedInOrganizationUuid:n}=await import("