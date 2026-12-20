// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-nt21y4h7.js
// Offset: 195855739
// Region: 195855769 to 195858285

";function _wo(){let n=bg();return n?{entrypoint:n.toLowerCase().slice(0,64)}:{}}function eki(){let n=vYa();return n&&!bx()?{session_id:n}:{}}var kYa=3600000;function Gfs(){let n=de().sessionHintsRefusedAt;if(n!==void 0&&Date.now()-n<kYa)return{};return{..._wo(),...eki()}}function zfs(){de().sessionHintsRefusedAt=Date.now()}var tki=["entrypoint","session_id","request_id"],u=new Set(tki);function Kfs(n,s,i){let o=tki.filter((t)=>i[t]!==void 0);if(n!==400||o.length===0)return[];let e=cue(s);if(!aot.test(e))return[];let r=o.filter((t)=>JWn(e,t));if(r.length>0)return r;return Object.keys(i).some((t)=>!u.has(t)&&JWn(e,t))?[]:o}function Mir(n){return n.includes("entrypoint")||n.includes("session_id")}function fzd(n){let{entrypoint:s,session_id:i,request_id:o,...e}=n;return e}
export{_wo,eki,kYa,Gfs,zfs,tki,Kfs,Mir,fzd};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var qfs=["compliance_restricted","org_mismatch","org_toggle_disabled","summon_foreign_sender","user_entitlement_denied","write_gate_disabled"],Yfs=["acl_unsupported","artifact_limit_reached","audience_conflict","auto_edit_refused","bad_json","capability_refused","cas_link_refused","cmek_key_disabled","content_pending","content_refused","content_too_large","contract_refused","credential_required","database_org_cap","database_too_large","embeds_too_large","external_sharing_disabled","group_grant_forbidden","instance_dup_unavailable","instance_locked","invalid_request","invalid_slug","live_doc","live_over_budget","live_path_cap","live_path_delete","live_refused","multi_file_unavailable","never_published","not_found","not_owner","one_live_path","origin_required","owner_mode_only","patch_no_base","path_is_live","pin_unsupported","provision_conflict","public_mode_disabled","publish_settling","rate_limited","read_mode_refused","read_timeout","render_busy","render_embeds_container","render_over_budget","render_unavailable","soft_deleted","soft_deleted_swept","source_refused","title_invalid","too_many_concurrent","type_cap_unavailable","type_cross_org","type_instances_off","type_is_instance","type_no_release","type_single_file","unknown_version","write_conflict"];
export{qfs,Yfs};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{at}from"