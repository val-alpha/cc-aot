// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-b0sy949c.js
// Offset: 211995058
// Region: 211995088 to 211997102

");return i.chain(t(e),n(e))}if(process.env[f]&&process.env[f]!=="false")return async()=>{throw new i.CredentialsProviderError("EC2 Instance Metadata Service access disabled",{logger:e.logger})};return e.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata"),s(e)};function g(e,o){let r=A(e),n,s,t,d=async(a)=>{if(a?.forceRefresh)return await r(a);if(t?.expiration){if(t?.expiration?.getTime()<Date.now())t=void 0}if(n)await n;else if(!t||o?.(t))if(t){if(!s)s=r(a).then((l)=>{t=l,s=void 0})}else return n=r(a).then((l)=>{t=l,n=void 0}),d(a);return t};return d}var A=(e)=>async(o)=>{let r;for(let n of e)try{return await n(o)}catch(s){if(r=s,s?.tryNextLink)continue;throw s}throw r};var v=!1,zst=(e={})=>g([async()=>{if(e.profile??process.env[m.ENV_PROFILE]){if(process.env[Bul]&&process.env[jul]){if(!v)(e.logger?.warn&&e.logger?.constructor?.name!=="NoOpLogger"?e.logger.warn.bind(e.logger):console.warn)(`@aws-sdk/credential-provider-node - defaultProvider::fromEnv WARNING:
    Multiple credential sources detected: 
    Both AWS_PROFILE and the pair AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY static credentials are set.
    This SDK will proceed with the AWS_PROFILE value.
    
    However, a future version may change this behavior to prefer the ENV static credentials.
    Please ensure that your environment only sets either the AWS_PROFILE or the
    AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY pair.
`),v=!0}throw new c.CredentialsProviderError("AWS_PROFILE is set, skipping fromEnv provider.",{logger:e.logger,tryNextLink:!0})}return e.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromEnv"),ITs(e)()},async(o)=>{e.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromSSO");let{ssoStartUrl:r,ssoAccountId:n,ssoRegion:s,ssoRoleName:t,ssoSession:d}=e;if(!r&&!n&&!s&&!t&&!d)throw new c.CredentialsProviderError("Skipping SSO provider in default chain (inputs do not include SSO fields).",{logger:e.logger});let{fromSSO:a}=await import("