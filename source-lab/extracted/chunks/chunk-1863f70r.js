// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-1863f70r.js
// Offset: 214005873
// Region: 214005903 to 214007520

"),d=await V(t.session.host);if(!d.available)return{type:"text",value:`No audio recording tool found.${d.installCommand?`
Install audio recording tools? Run: ${d.installCommand}`:`
Install SoX manually for audio recording.`}`};if(!await x(t.session.host)){let e;return e="your system's audio settings",{type:"text",value:`Microphone access is denied. To enable it, go to ${e}, then run /voice again.`}}let c=n==="hold"||n==="tap"?n:a.voice?.mode??"hold";if((await Rr("userSettings",{voiceEnabled:!0,voice:{...a.voice,enabled:!0,mode:c}},void 0,t.storageV5)).error)return{type:"text",value:"Couldn't update settings. Check your settings file for syntax errors."};l("tengu_voice_toggled",{enabled:!0,tap_mode:c==="tap"});let m=yw("voice:pushToTalk","Chat","space"),A=c==="tap"?`Tap ${m} (with input empty) to start, tap again to send.`:`Hold ${m} to record.`,i=Yat(a.language),h=ye(),v=h.voiceLangHintLastLanguage!==i.code,y=v?0:h.voiceLangHintShownCount??0,u=!i.fellBackFrom&&y<_,g="";if(i.fellBackFrom)g=` "${i.fellBackFrom}" isn't a supported dictation language; using English. Change it in /config.`;else if(u)g=` Dictation language: ${i.code} (/config to change).`;if(v||u)await Ye((e)=>({...e,voiceLangHintShownCount:y+(u?1:0),voiceLangHintLastLanguage:i.code}),t.storageV5);let L=r.note?` ${r.note}`:"";return{type:"text",value:`Turned on voice mode (${c}). ${A}${g}${L}`}};export{O as call};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{Qhc,Jaa,u4s,jxc}from"