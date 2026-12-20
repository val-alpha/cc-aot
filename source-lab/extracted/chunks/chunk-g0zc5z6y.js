// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-g0zc5z6y.js
// Offset: 185975688
// Region: 185975718 to 185977318

";var d=(e)=>new Set((fe("policySettings")?.hooks?.[e]??[]).map((o)=>gi(o)));function eHn(e){let o={isHolding:sko(),isFaulted:!1,managedKeys:new Set};if(!o.isHolding)return o;try{o.isHolding=pA()||fe("policySettings")?.allowManagedHooksOnly===!0}catch(t){i(t),o.isFaulted=!0}if(!o.isHolding)return o;try{o.managedKeys=d(e)}catch(t){i(t),o.isFaulted=!0}return o}var a=(e)=>e.reduce((o,t)=>o+t.hooks.length,0);var pRt=(e)=>SH(e)||H3e(e);var l=(e)=>e.pluginRoot===void 0&&e.deviceOwner===void 0&&e.hooks.every((o)=>o.type==="callback"||o.type==="function");function kXr(e,o){let t=()=>e.deviceOwner===void 0&&o.managedKeys.has(gi(e));return e.pluginId!==void 0?pRt(e.pluginId):l(e)||t()}function f(e,o){try{return kXr(e,o)}catch{return l(e)}}function lii(e){try{let o=Qgt(e);return o!==void 0&&nko(o)}catch{return!1}}function u(e,o,t){if(!(e.pluginId===void 0&&e.hooks.some((p)=>Qgt(p)!==void 0)))return f(e,o)===t?[]:[e];let r=e.hooks.filter((p)=>lii(p)!==t),n=r.length===e.hooks.length;if(n||r.length===0)return n?[e]:[];return[{...e,hooks:r}]}function Wsn(e,o,t){if(t==="included")return e;let s=t==="only",r=eHn(o);if(!r.isHolding)return s?[]:e;let n=e.flatMap((y)=>u(y,r,s));if(s?n.length>0:a(n)<a(e))Rzn();return n}function uW(){return m("WorktreeCreate").length>0}function Buo(){return m("WorktreeRemove").length>0}function m(e){return Wsn([...QR(e)],e)}
export{eHn,pRt,kXr,lii,Wsn,uW,Buo};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{J}from"