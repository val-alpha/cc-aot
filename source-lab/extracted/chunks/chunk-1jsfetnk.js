// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-1jsfetnk.js
// Offset: 204489256
// Region: 204489286 to 204494490

")]),r=await QXe(tL(!1)),s=cs(),a=await Promise.race([new Promise((H)=>{r.render(e(u,{storageV5:p,children:e(n,{onDone:H})}))}),r.waitUntilExit().catch(i).then(()=>{return})]);r.unmount();let m=cs(),w=a??(m!==null&&m!==s);if(w)process.stdout.write(`Login successful.
`);else process.stderr.write(`Login interrupted.
`);await yM(),process.exit(w?0:1)}process.stderr.write(`Managed settings on this machine configure a Cloud gateway sign-in; run interactive /login to authenticate.
`),process.exit(1)}let B=x?x==="claudeai":!L,G=process.env.CLAUDE_CODE_OAUTH_REFRESH_TOKEN,R=await OTr(B,!G);if("refusal"in R)return X(R.refusal);if(R.hybridOnlySignIn)process.stdout.write(`This computer's managed settings (allowedProviders) don't include the Anthropic API. In your browser, choose the organization that your administrators manage in Anthropic's Enterprise Admin Console. This is an organization sign-in, not a claude.ai login.
`);if(G){let n=process.env.CLAUDE_CODE_OAUTH_SCOPES;if(!n)process.stderr.write(`CLAUDE_CODE_OAUTH_SCOPES is required when using CLAUDE_CODE_OAUTH_REFRESH_TOKEN.
Set it to the space-separated scopes the refresh token was issued with
(e.g. "user:inference" or "user:profile user:inference user:sessions:claude_code user:mcp_servers").
`),process.exit(1);let u=n.split(/\s+/).filter(Boolean);try{l("tengu_login_from_refresh_token",{});let r=await P5t(u);if(r.outcome==="refused")await W(r.rejection);let s=Rd(),a=await _Ee(G,{scopes:u,expiresIn:tXe,clientId:process.env.CLAUDE_CODE_OAUTH_CLIENT_ID||void 0,storageV5:p}),m=await Syt(a);if(m.outcome==="refused"){if(s)await CRi(s,p);let C=await CJ(a);await W({...m.rejection,message:`${m.rejection.message}
${C}

${J}`})}let w=a.profile!==void 0?{profile:a.profile,stamped:a.profileOriginStamped===!0}:a.scopes.includes(iK)?await Dvo(a.accessToken).then((C)=>({profile:C.rawProfile,stamped:C.originStamped===!0})):void 0,{subscriptionTypeSource:H,subscriptionTypeVerifiedAt:j,profileOriginStamped:se,...ne}=a,F={...ne,...w?.profile!==void 0&&{profile:w.profile},...te(W_t(w?.profile?.organization.organization_type),w?.stamped===!0),rateLimitTier:w?.profile?.organization.rate_limit_tier??null},z=await hlt({accessToken:F.accessToken,startupGateFollows:!0,newLogin:F,untieredLogin:mlt(F),organizationName:w?.profile?.organization.name});if(!z.ok&&pvn(z.evaluation)==="refused"){if(s)await CRi(s,p);let C=await CJ(F);await ee(`${z.message} ${C}

${J}`)}let V=await Bkt(F,{storageV5:p,credentials:b}),q=await _A(b,m.outcome==="permitted"?m.verified:void 0,void 0,{afterInstall:!0});if(!q.valid){let C=await Ovn(q,V?.storage,{storageV5:p,credentials:b});if(C?.restored===!1)process.stderr.write(xvn(C)+`
`);await W(q)}if(await jDs(V?.storage,b),!z.ok)process.stderr.write(`${lGi(z.message)}
`);else if(z.warning!==void 0)process.stderr.write(`${z.warning}
`);if(await Ye((C)=>{if(C.hasCompletedOnboarding)return C;return{...C,hasCompletedOnboarding:!0}},p),l("tengu_oauth_success",{loginWithClaudeAi:C6(F.scopes)}),process.stdout.write(`Login successful.
`),V?.departingLoginMayRemain)process.stderr.write(`${TUe}
`);await Z(p),await qr("cli_auth_login"),await Ege(),process.exit(0)}catch(r){let s=r instanceof elt;if(Dw(r,Mvo)||s)t(`Login from refresh token failed: ${d(r)}`,{level:"error"});else i(r);let a=DZ(r);if(process.stderr.write(`Couldn't log in: ${d(r)}
${a?a+`
`:""}`),s)process.stderr.write(`
${J}
`);await rn("cli_auth_login",s?"cli_auth_login_not_saved":"cli_auth_login_refresh_token_failed"),await Ege(),await yM(),process.exit(1)}}let U=y?"sso":void 0,h=new P3,T=Boolean(process.stdin.isTTY&&process.stdout.isTTY);if(T)JC();let g=oe({input:process.stdin,output:process.stdout,terminal:T,prompt:""});g.on("SIGINT",()=>process.exit(130)),g.on("SIGCONT",()=>g.resume()),g.on("line",(n)=>{if(h.hasReceivedAuthorizationCode())return;let u=dze(n);if("problem"in u){let r=process.stdin.isTTY&&g.getPrompt()!=="";if(r&&process.stdin.isRaw&&!T)process.stdout.write(`
`);if(n.trim()||!r)process.stderr.write(`${u.problem}
`);if(r)process.stdout.write(g.getPrompt());return}if(l("tengu_oauth_manual_entry",{}),h.handleManualAuthCodeInput(u),T&&h.hasReceivedAuthorizationCode())g.setPrompt(""),process.stdout.write(`Signing in\u2026
`)});let D=!1,Y=!1,K=new Promise((n,u)=>{g.once("close",()=>{if(Y=!0,(D||T)&&!h.hasReceivedAuthorizationCode())u(new M)})}),O=(n)=>{if(D&&String(n).includes("\x04"))g.close()};process.stdin.on("data",O);try{l("tengu_oauth_flow_start",{loginWithClaudeAi:B});let n=ITr(h,R,async(a)=>{if(D){if(Y)throw new M;process.stdout.write(`${Odr}
`),process.stdout.write(`Sign in at:
${OE(Pkt(a),void 0,{assumeSupport:!0})}
`),g.setPrompt(n5d),process.stdout.write(g.getPrompt());return}process.stdout.write(`Opening browser to sign in\u2026
`),process.stdout.write(`If the browser didn't open, visit:
${OE(Pkt(a),void 0,{assumeSupport:!0})}
`),g.setPrompt("Paste code here if prompted > "),process.stdout.write(g.getPrompt())},{loginHint:f,loginMethod:U,...process.stdin.isTTY&&{onCallbackListenerUnavailable:()=>{D=!0}},acceptsCloudSessionsOnlyGrant:!0}),u=await Promise.race([n,K]).finally(()=>g.removeAllListeners("line"));if(R.hybridOnlySignIn||R.settingsOnlyGrant){let{isSettingsOnlyGrant:a}=await import("