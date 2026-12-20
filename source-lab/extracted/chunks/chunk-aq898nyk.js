// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-aq898nyk.js
// Offset: 199337984
// Region: 199338014 to 199338860

");if(Ne&&Ih()&&rLi())tn=yt(Uc(),{identity:!0});let{lines:b,mantleOverride:I}=await s({pendingUserModel:Ao!=null?Ao:mi==="inherit"?void 0:mi});if(en=I,b.length===0)tn=void 0;for(let te of b)process.stderr.write(`Warning: ${te}
`)}catch(s){i(s)}let{effectiveModel:pi,initialMainLoopModel:Tu,resolvedInitialModel:Ke,rawModelRequest:Ou,restrictedModel:Du,unservedModelSpelling:_p,settingLayer:yp}=await ml({userSpecifiedModel:Ao,agentModel:mi,agentModelSource:ci!==void 0?"routine":"agent",routineModelTransientlySkipped:na,storageV5:E,credentials:R});Vs("action_model_resolved");let fi=wZ(Ke);if(fi!==null)return vh(fi),await pj({sessionId:j(),message:fi,reason:"managed_settings_invalid"}),Ss(void 0,"managed_settings_invalid");let aa=Ao==="default"?en:void 0;if(en&&(pi==null||e.model==="default"))WS(en);if(se&&WSo()){let s=import.meta.require("