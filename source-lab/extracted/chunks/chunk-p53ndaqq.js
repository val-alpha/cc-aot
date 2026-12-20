// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-p53ndaqq.js
// Offset: 228332653
// Region: 228332683 to 228334241

";import{basename as m,dirname as g}from"path";function RTr(l,{accountListing:c,lastCompleteList:o},s,a,f){try{if(!v$n())return"sync_not_armed";if(!Ohe()||nre())return"sync_off";if(c==="refused")return"listing_refused";if(o===null||s===null)return"unknown";let t=Ju(l),u=new Set;for(let[n,d]of o.dirsById)for(let e of d)if(Ju(n1(e))===t)u.add(n);if(u.size===0)return"absent_from_listing";let r=s.find((n)=>n.bucket===o.bucket&&n.pluginId!==void 0&&u.has(n.pluginId));switch(r?.outcome){case void 0:{let n=a.find((d)=>{let e=qWt(d);return e!==void 0&&m(g(e))===o.bucket&&Ju(n1(e))===t});switch(n?.type){case void 0:return"no_copy_at_load";case"path-not-found":return n.errno===void 0?"no_copy_at_load":"folder_load_failed";case"generic-error":return n.guardHookRefused?"guard_hook_refused":"folder_load_failed";default:return"folder_load_failed"}}case"held_back":return"held_back";case"not_loaded":{let n=iJ(r.pluginName,ts);if(f.some((e)=>e.type==="synced-plugin-shadowed"&&e.source===n))return"local_copy_wins";if(r.managed)return"not_loaded";if(s.find((e)=>Lt(e.pluginName)===Lt(r.pluginName))!==r)return"same_name";if(a.some((e)=>Cue(e)&&e.source===n))return"dependency_unmet";return r.defaultOff?"default_off":"not_loaded"}case"loaded":return"unknown"}}catch(t){return Q("warn","plugins_sync_absence_unreadable"),i(t),"unknown"}}
export{RTr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{A,FA,Gk}from"