// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-cq7nr3hr.js
// Offset: 218878121
// Region: 218878151 to 218879701

").register(e,t,{isReaderOn:()=>qm(),isBatchAwaited:()=>S("tengu_virtual_toast",!1),isRegulated:()=>Ro("hipaa")||Ro("zdr"),chartNote:{isOn:()=>S("tengu_fancy_creek",!1),of:(r)=>(c("easel_chart_offer"),a(r))}})};var s=!1;var x=new Set(["linux","macos"]);function i(){let e=S(o(),s)===!0,r=kTe()&&pe()||x.has(v())||!1;if(!e||!r||K4t.get()?.()!==!1)return!1;return ah(),!Ro("hipaa")&&!Ro("zdr")}var n="Draws charts in the transcript: a chart tool for Claude, and automatic charts for MCP results that are metrics over time";var u="easel";var k=()=>T_({name:"cc-plugin-easel",displayName:"Easel",summary:"Charts in the transcript",category:"interface",description:n,isAvailable:i,hooksModule:ZI(FPt(u),f,()=>d()),userConfig:{autoCharts:{type:"boolean",title:"Auto charts",description:"Draw a chart under an MCP result that is metrics over time, without being asked. Off: only the charts Claude asks for.",required:!1,default:!0},autoChartSkip:{type:"string",title:"Auto charts: servers to skip",description:'MCP servers whose results never get an auto chart, separated by commas. A server is named as its tools name it: "grafana" for mcp__grafana__query.',required:!1,default:""}}});export{n as PLUGIN_DESCRIPTION,f as SUPPLEMENTED_MODULE,o as availabilityFlag,a as chartOffer,l as default,i as isAvailable,s as isOnByDefault,k as registerPlugin};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{zt}from"