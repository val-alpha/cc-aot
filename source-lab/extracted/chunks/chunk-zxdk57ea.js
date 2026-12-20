// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-zxdk57ea.js
// Offset: 212009783
// Region: 212009813 to 212011057

").then(({fromTokenFile:t})=>t({webIdentityTokenFile:e.web_identity_token_file,roleArn:e.role_arn,roleSessionName:e.role_session_name,roleAssumerWithWebIdentity:r.roleAssumerWithWebIdentity,logger:r.logger,parentClientConfig:r.parentClientConfig})().then((o)=>te.setCredentialFeature(o,"CREDENTIALS_PROFILE_STS_WEB_ID_TOKEN","q")));var A=async(e,r,t,o={},s=!1)=>{let n=r[e];if(Object.keys(o).length>0&&x(n))return R(n,t);if(s||K(n,{profile:e,logger:t.logger}))return B(e,r,t,o,A);if(x(n))return R(n,t);if(re(n))return oe(n,t);if(V(n))return X(t,e);if(Z(n))return await Q(e,n,t);if(J(n))return Y(e,t);throw new ne.CredentialsProviderError(`Could not resolve credentials using profile: [${e}] in configuration/credentials file(s).`,{logger:t.logger})};var Uul=(e={})=>async({callerClientConfig:r}={})=>{let t={...e,parentClientConfig:{...r,...e.parentClientConfig}};t.logger?.debug("@aws-sdk/credential-provider-ini - fromIni");let o=await k.parseKnownFiles(t);return A(k.getProfileName({profile:e.profile??r?.profile}),o,t)};
export{Uul};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{r5}from"