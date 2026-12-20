// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-4dfyga3p.js
// Offset: 179170260
// Region: 179170290 to 179170993

");return _("tengu_wif_user_oauth_refresh_race_resolved",{mode:h(o)}),t("wif: adopting sibling-rotated access token from credentials file; skipping refresh grant"),u}}catch(u){t(`wif: rotated-token adoption check failed: ${d(u)}`)}return e(f)}}function be(e,n){let o=async()=>{try{let s=await import("fs");return JSON.parse(await s.promises.readFile(n,"utf-8"))}catch{return null}};return async(s)=>{let f=(await o())?.refresh_token;try{return await e(s)}catch(u){if(u instanceof Xy&&(u.statusCode===400||u.statusCode===401)&&typeof u.body==="string"&&u.body.includes('"invalid_grant"')&&h3t(u)===null&&typeof f==="string"&&f)try{let _=await o();if(_&&_.refresh_token===f){let{logEvent:h}=await import("