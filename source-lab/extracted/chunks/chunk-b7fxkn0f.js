// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-b7fxkn0f.js
// Offset: 228329066
// Region: 228329096 to 228331329

").isMcpProgramCall(o.name,s)),(y)=>O=y),T=f.join(`
`);return{data:T===""?E:[...typeof E==="string"?[{type:"text",text:E}]:E??[],{type:"text",text:T}],savedOutputNote:O,[hze]:b,...(h||p||M)&&{mcpMeta:{...h&&{_meta:h},...p&&{structuredContent:p},...M&&{resourceLinks:M}}}}}function we(e,s){return{...e.search_hint!==void 0&&{[k3.searchHint]:e.search_hint},...e.always_load!==void 0&&(!(ve()&&Ea())||Hm())&&{[k3.alwaysLoad]:e.always_load&&!(Txd()&&!Imo(bo(TW,s)))},...e.max_result_size_chars!==void 0&&{[k3.maxResultSizeChars]:e.max_result_size_chars},...e.requires_user_interaction!==void 0&&{[k3.requiresUserInteraction]:e.requires_user_interaction},...e.kind!==void 0&&{[gCo.kind]:e.kind},...e.server_id!==void 0&&{[gCo.serverId]:e.server_id},...e.origin!==void 0&&{[gCo.origin]:e.origin}}}var re=8,wGi=256;function cPl(e=()=>performance.now()){let s=[],l=[],m=0,o=0,u=!1,d=!1,c=!1,f=je();return{noteStagedRow(g){if(g.mount_path!==Mca)return!1;let p=g.content_sha256,h=typeof p==="string"&&p.length>0&&p.length<=wGi?p:null;if(h===null){if(!c)c=!0,Q("warn","home_seed_stage_without_usable_etag",{});return!1}o++;let b={etag:h,beforeFirstCommand:!u&&!d,ordinal:o};s=[...s,b].slice(-re),l=[...l,{etag:h,ordinal:o,heardAtMs:e(),turnsAtHoldBefore:m}].slice(-re);try{f.emit(b)}catch{Q("error","home_seed_announcement_listener_threw",{})}return!0},noteStagedRowRead(g){if(g.mount_path!==Mca)return;let p=l.find((h)=>h.etag===g.content_sha256);if(p===void 0)return{onRecord:!1};return l=l.filter((h)=>h!==p),{onRecord:!0,ordinal:p.ordinal,behindMs:Math.round(e()-p.heardAtMs),turnsAtHoldBefore:p.turnsAtHoldBefore,turnAtHoldMeanwhile:m>p.turnsAtHoldBefore}},markTurnAtHold(){m++},markUserFrameDelivered(){d=!0},markFirstCommandDequeued(){u=!0},firstCommandDequeued(){return u},announcements(){return s},announcementCount(){return o},announcementForEtag(g){return s.findLast((p)=>p.etag===g)},announced:{subscribe:f.subscribe}}}
export{ZDs,jTr,d9n,c9n,QMo,ZMo,SGi,WTr,GTr,j7t,tPl,nPl,oPl,rPl,sPl,zTr,nEn,eLs,iPl,aPl,lPl,dPl,wGi,cPl};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{LFe}from"