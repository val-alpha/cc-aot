// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-vs6n4jng.js
// Offset: 211974206
// Region: 211974236 to 211976081

"),r=await e();return(await t({...r,path:Kd})).toString()}catch(e){}};rh.resolveDefaultsModeConfig=Zd});var Si=ge(function(Ei){Object.defineProperty(Ei,"__esModule",{value:!0});Ei.warning=void 0;Ei.stsRegionDefaultResolver=nh;var ht=cj(),yi=r5();function nh(e={}){return yi.loadConfig({...ht.NODE_REGION_CONFIG_OPTIONS,async default(){if(!Ei.warning.silence)console.warn("@aws-sdk - WARN - default STS region of us-east-1 used. See @aws-sdk/credential-providers README and set a region explicitly.");return"us-east-1"}},{...ht.NODE_REGION_CONFIG_FILE_OPTIONS,...e})}Ei.warning={silence:!1}});var B2e=ge(function(Se){var qe=cj(),wi=Si(),oh=(e)=>({setRegion(t){e.region=t},region(){return e.region}}),ah=(e)=>({region:e.region()});Object.defineProperty(Se,"NODE_REGION_CONFIG_FILE_OPTIONS",{enumerable:!0,get:function(){return qe.NODE_REGION_CONFIG_FILE_OPTIONS}});Object.defineProperty(Se,"NODE_REGION_CONFIG_OPTIONS",{enumerable:!0,get:function(){return qe.NODE_REGION_CONFIG_OPTIONS}});Object.defineProperty(Se,"REGION_ENV_NAME",{enumerable:!0,get:function(){return qe.REGION_ENV_NAME}});Object.defineProperty(Se,"REGION_INI_NAME",{enumerable:!0,get:function(){return qe.REGION_INI_NAME}});Object.defineProperty(Se,"resolveRegionConfig",{enumerable:!0,get:function(){return qe.resolveRegionConfig}});Se.getAwsRegionExtensionConfiguration=oh;Se.resolveAwsRegionExtensionConfiguration=ah;Object.keys(wi).forEach(function(e){if(e!=="default"&&!Object.prototype.hasOwnProperty.call(Se,e))Object.defineProperty(Se,e,{enumerable:!0,get:function(){return wi[e]}})})});
export{L9e,H9e,N9e,F2e,uG,$2e,F9e,Pfe,U2e,qae,$9e,U9e,B9e,j9e,W9e,B2e};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{uOe,cj}from"