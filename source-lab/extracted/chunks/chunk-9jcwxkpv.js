// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-9jcwxkpv.js
// Offset: 185336378
// Region: 185336408 to 185378513

")]),y=g();if(!y)return"no_session";return Rpo({...e,identifier:String(e.prNumber),action:o,branch:s}),await h(y,e.prNumber,e.prUrl,e.prRepository),"linked"}var I5=/(?:^|[;&|]|\b(?:then|do)\b)\s*gh\s+(?!auth\b|help\b|version\b|alias\b|completion\b|config\b)/,L5=/API rate limit (?:already )?exceeded|exceeded a secondary rate limit|\bRATE_LIMITED\b/i,D5=60000;class TLa{backoffUntil=0}function Uvd(e,o,s){if(!I5.test(e)||!L5.test(o)||Date.now()<s.backoffUntil)return;return s.backoffUntil=Date.now()+D5,"<system-reminder>GitHub API rate limit exceeded (5,000/hr shared across all tools and agents). Run `gh api rate_limit --jq .resources` and sleep until reset before further gh calls. If polling in a loop, use ScheduleWakeup instead of retrying.</system-reminder>"}var N5=5000,F5="bot_protected_tengu_crystalline_wren";async function nc(e,o,s){if(pt())return!1;if(s!==void 0&&!xO.test(s))return!1;let h=o&&!o.startsWith("-")&&!/^[a-z][a-z0-9+.-]*:\/\//i.test(o)?o:void 0,g=["pr","view",...h?[h]:[],...s?["--repo",s]:[],"--json","url"],y=V(F5,{safe:!0}),E=EIe(),R=y&&E!==void 0?Lr(E):E;if(R===null&&s===void 0)return!1;let{code:I,stdout:D}=await vt("gh",g,{timeout:N5,preserveOutputOnError:!1,useCwd:!0,...y&&{cwd:R??E,env:eAs(process.env),withoutControllingTerminal:!0}});if(I!==0)return!1;let U=ee(D)?.url;if(!U)return!1;let z=ean(U);if(!z)return!1;return await sc(z,e),!0}import{basename as $5}from"path";var LNn={cursor:{ideKind:"vscode",displayName:"Cursor",processKeywordsMac:["Cursor Helper","Cursor.app"],processKeywordsWindows:["cursor.exe"],processKeywordsLinux:["cursor"]},windsurf:{ideKind:"vscode",displayName:"Devin Desktop",processKeywordsMac:["Windsurf Helper","Windsurf.app","Devin Helper","Devin.app"],processKeywordsWindows:["windsurf.exe","Devin.exe"],processKeywordsLinux:["windsurf","devin-desktop"]},vscode:{ideKind:"vscode",displayName:"VS Code",processKeywordsMac:["Visual Studio Code","Code Helper"],processKeywordsWindows:["code.exe"],processKeywordsLinux:["code"]},intellij:{ideKind:"jetbrains",displayName:"IntelliJ IDEA",processKeywordsMac:["IntelliJ IDEA"],processKeywordsWindows:["idea64.exe"],processKeywordsLinux:["idea","intellij"]},pycharm:{ideKind:"jetbrains",displayName:"PyCharm",processKeywordsMac:["PyCharm"],processKeywordsWindows:["pycharm64.exe"],processKeywordsLinux:["pycharm"]},webstorm:{ideKind:"jetbrains",displayName:"WebStorm",processKeywordsMac:["WebStorm"],processKeywordsWindows:["webstorm64.exe"],processKeywordsLinux:["webstorm"]},phpstorm:{ideKind:"jetbrains",displayName:"PhpStorm",processKeywordsMac:["PhpStorm"],processKeywordsWindows:["phpstorm64.exe"],processKeywordsLinux:["phpstorm"]},rubymine:{ideKind:"jetbrains",displayName:"RubyMine",processKeywordsMac:["RubyMine"],processKeywordsWindows:["rubymine64.exe"],processKeywordsLinux:["rubymine"]},clion:{ideKind:"jetbrains",displayName:"CLion",processKeywordsMac:["CLion"],processKeywordsWindows:["clion64.exe"],processKeywordsLinux:["clion"]},goland:{ideKind:"jetbrains",displayName:"GoLand",processKeywordsMac:["GoLand"],processKeywordsWindows:["goland64.exe"],processKeywordsLinux:["goland"]},rider:{ideKind:"jetbrains",displayName:"Rider",processKeywordsMac:["Rider"],processKeywordsWindows:["rider64.exe"],processKeywordsLinux:["rider"]},datagrip:{ideKind:"jetbrains",displayName:"DataGrip",processKeywordsMac:["DataGrip"],processKeywordsWindows:["datagrip64.exe"],processKeywordsLinux:["datagrip"]},appcode:{ideKind:"jetbrains",displayName:"AppCode",processKeywordsMac:["AppCode"],processKeywordsWindows:["appcode.exe"],processKeywordsLinux:["appcode"]},dataspell:{ideKind:"jetbrains",displayName:"DataSpell",processKeywordsMac:["DataSpell"],processKeywordsWindows:["dataspell64.exe"],processKeywordsLinux:["dataspell"]},aqua:{ideKind:"jetbrains",displayName:"Aqua",processKeywordsMac:[],processKeywordsWindows:["aqua64.exe"],processKeywordsLinux:[]},gateway:{ideKind:"jetbrains",displayName:"Gateway",processKeywordsMac:[],processKeywordsWindows:["gateway64.exe"],processKeywordsLinux:[]},fleet:{ideKind:"jetbrains",displayName:"Fleet",processKeywordsMac:[],processKeywordsWindows:["fleet.exe"],processKeywordsLinux:[]},androidstudio:{ideKind:"jetbrains",displayName:"Android Studio",processKeywordsMac:["Android Studio"],processKeywordsWindows:["studio64.exe"],processKeywordsLinux:["android-studio"]}},GO={code:"VS Code",cursor:"Cursor",windsurf:"Devin Desktop",antigravity:"Antigravity",vi:"Vim",vim:"Vim",nano:"nano",notepad:"Notepad","start /wait notepad":"Notepad",emacs:"Emacs",subl:"Sublime Text",atom:"Atom"};function YM(e){if(!e)return"IDE";let o=LNn[e];if(o)return o.displayName;let s=GO[e.toLowerCase().trim()];if(s)return s;let h=Be(e," "),g=h?$5(h).toLowerCase():null;if(g){let y=GO[g];if(y)return y;return oi(g)}return oi(e.toLowerCase())}import{basename as H5}from"path";var zO="CLAUDE_CODE_WATCHED_SLEEP",D0a=`${zO}=1`,B5=20,W5=1e4,j5=3,G5={m:60,h:3600,d:86400},z5=/\bsleep +(\d+(?:\.\d*)?)([smhd]?)(?=[ \t]*(?:$|\n|;(?![;&])|&&|\|\|))/g,t_=/[ \t]+|#[\t -~]*(?=\n)|(\d*(?:>>|>&|>|<)|&>>?)|(&&|\|\||[;&|\n])|((?:[\w./:=,+@%^~*?-]|\$[A-Za-z_!?]|'[\t\n -&(-~]*'|"(?:[\t\n !#%-[\]-_a-~]|\$[A-Za-z_!?])*")+)/y,K5=/^(?:%|(?:if|then|else|elif|fi|case|esac|for|select|while|until|do|done|in|function|time|coproc)$)/,V5=new Set(["cd","disown","echo","pwd","true","cat","chmod","cp","curl","date","head","ls","mkdir","mv","node","nohup","ps","python","python3","rm","setsid","sleep","tail","touch","wc"]),q5=/[^&>|]&(?![&>])|\\.&/;function Y5(e){return e.length>W5?[]:Array.from(e.matchAll(z5),(o)=>({start:o.index,end:o.index+o[0].length,seconds:Number(o[1])*(G5[o[2]??""]??1),argument:`${o[1]}${o[2]}`})).filter(({seconds:o})=>o>=B5)}function VO(e){return e?.type==="program"||e?.type==="list"?VO(e.children.at(-1)):e}function X5(e){let o="statement",s=!0,h=!1;t_.lastIndex=0;while(t_.lastIndex<e.length){let[g,y,E,R]=t_.exec(e)??[];if(g===void 0||h&&g.startsWith("#"))return!1;if(h=R!==void 0,R!==void 0){if(o!=="word"&&o!=="target"){if(K5.test(R))return!1;s&&=V5.has(R)}o="word"}else if(y!==void 0){if(o!=="word")return!1;o="target"}else if(E===void 0||E===`
`&&o!=="word"){if(o==="target"&&!/^[ \t]/.test(g))return!1}else if(o!=="word")return!1;else if(E==="|")o="piped";else if(E==="&&"||E==="||")o="command";else if(E==="&"||s)o="statement",s=!0;else return!1}return s&&(o==="statement"||o==="command")}async function RTd(e){if(e.includes(zO)||EXo(e)!==e)return;for(let o of Y5(e).slice(0,j5)){let s=e.slice(o.end);if(!X5(e.slice(0,o.start))||/^[ \t]*[&|]/.test(s)&&q5.test(s))continue;let h=e.slice(0,o.end),g=await kk(h).catch(()=>{return}),y=VO(dy().parse(h)??void 0);if(g?.kind==="simple"&&y?.type==="command"&&y.startIndex===o.start&&y.endIndex===o.end)return o}return}function tci(e){return H5(e)==="bash"&&!r.CLAUDE_CODE_SHELL_PREFIX}function xTd(e,{start:o,end:s}){return`${e.slice(0,o)}{ ${D0a} ${e.slice(o,s)} || ( case $? in 141) ;; *) \\builtin exit "$?";; esac ); }${e.slice(s)}`}import{execFile as b4,spawn as gM}from"child_process";import{appendFile as k4,mkdir as E4,readFile as v4,stat as h_,writeFile as R4}from"fs/promises";import*as Ps from"os";import{basename as Xu,dirname as i_,join as fc,relative as x4,sep as Ts}from"path";function Ppo(e){let o=ht();return C3(o,e&&Jc(e,o))}function ac(e,o,s){let h=new Set((e??"").split(s)),g=o.filter((y)=>{if(y.includes(s))return t(`Dropping plugin bin path that holds the PATH delimiter: ${y}`),!1;return!h.has(y)});return{appended:g,path:[e,...g].filter(Boolean).join(s)}}function PTd(e,o,s){if(o.length===0)return{};let h=Ry(e,"PATH"),{appended:g,path:y}=ac(e[h],o,s);return g.length>0?{[h]:y}:{}}import*as qO from"os";import{join as J5}from"path";var Q5=[".bash_profile",".bash_login",".profile",".bashrc"];function cc(){let e=hi();return C([qO.homedir(),e.HOME??"",`${e.HOMEDRIVE??""}${e.HOMEPATH??""}`]).filter((o)=>o!=="").flatMap((o)=>Q5.map((s)=>J5(o,s)))}import{createHash as Z5}from"crypto";import{readdir as e4,readFile as t4,stat as n4,unlink as r4,writeFile as o4}from"fs/promises";import{basename as s4,dirname as JO,join as As,posix as i4}from"path";var a4="tengu_compressed_whisper",l4=3600000,c4=604800000,d4=/^(?:PATH|HOME|HOMEDRIVE|HOMEPATH|USERPROFILE|SYSTEMROOT|WINDIR|TERM|ORIGINAL_PATH|SHELLOPTS|BASHOPTS|POSIXLY_CORRECT|MSYS.*|CYGWIN.*|BASH_FUNC_.*)$/i,u4=["profile","bash.bashrc","msystem","fstab","nsswitch.conf"],f4=/^(?:000-msys2|aliases|bash_profile|env|gawk|git-prompt|lang|locale|perlbin|tzset)\.sh$/,p4=/^\/(?:[a-z]+(?:32|64)|usr|bin|opt|cmd)(?:\/[\w-]+)*$/;async function YO(e){try{let{size:o,mtimeMs:s}=await n4(e);return`${o}:${s}`}catch(o){if(Y(o))return;throw o}}function XO(e){return e.replace(/\/+$/,"").toLowerCase()}function QO(e){let o=process.env,s=new Set([...(o[Ry(o,"PATH")]??"").split(";"),...cc().map((h)=>As(JO(h),"bin"))].map((h)=>{let g=fF(h.replaceAll('"',"")),y=g.startsWith("//")?"/":"";return XO(y+i4.normalize(g))}));return s.delete(""),s.delete("."),e.split(":").map(XO).every((h)=>s.has(h)||p4.test(h))}function tM(){return!VT()&&!r.CLAUDE_CODE_DISABLE_SHELL_HEAD_START&&S(a4,!0)}async function r_(e,o){try{let s=Object.entries(process.env);if((await Promise.all(cc().map(YO))).some((X)=>X!==void 0)||s.some(([X])=>/^BASH_ENV$/i.test(X)))return{outcome:"own_files"};let g=["..",As("..","..")].map((X)=>As(JO(e),X)),y=await Promise.all(g.flatMap((X)=>["","mingw64","clangarm64"].map((q)=>As(X,q,"etc","profile.d"))).map(async(X)=>(await e4(X).catch((Z)=>{if(Y(Z))return[];throw Z})).filter((Z)=>/\.sh$/i.test(Z)).sort().map((Z)=>As(X,Z))));if(y.flat().some((X)=>!f4.test(s4(X))))return{outcome:"added_script"};let E=[e,...g.flatMap((X)=>u4.map((q)=>As(X,"etc",q))),...y.flat()],R=Z5("sha256").update(_([s.filter(([X])=>d4.test(X)).map(([X,q])=>[X.toUpperCase(),q]).sort(),E,await Promise.all(E.map(YO))])).digest("hex").slice(0,32),I=As(o,`login-path-${R}.sh`),[,D,U]=/^# (\d+) (\/.*)\n$/.exec(await t4(I,"utf8").catch(()=>""))??[];if(U===void 0||!QO(U))return{outcome:"first",file:I};let z=Math.abs(Date.now()-Number(D));return z>c4?{outcome:"too_old",file:I}:{outcome:"reused",file:I,path:U,isCheckDue:z>l4}}catch(s){return t(`Remembered login PATH not looked up: ${s}`),{outcome:"unreadable"}}}async function o_(e,o){try{let s=QO(o);if(!s)a("shell_login_path_reuse","unknown_folder");if(await r4(e).catch((h)=>{if(!Y(h))throw h}),s)await o4(e,`# ${Date.now()} ${o}
`,{flag:"wx"})}catch(s){t(`Login PATH not remembered: ${s}`)}}async function rM(e,o,s){let h=await r_(e,o);if(h.outcome!=="reused"||!h.isCheckDue)return;let g=await s(e).catch(()=>{return});if(g===void 0){a("shell_login_path_check","probe_failed");return}if(g===h.path)c("shell_login_path_check");else a("shell_login_path_check","differs");await o_(h.file,g)}import{randomBytes as m4}from"crypto";import{lstatSync as h4}from"fs";import{lstat as oM,mkdir as sM,realpath as iM}from"fs/promises";import{join as ea,sep as g4}from"path";var aM={enabled:!1,enforce:!1,everywhere:!1,python_leg:"on"};function y4(){return aM}function _4(){return!1}function s_(){return!1}function dM(){return null}function S4(e){return e.python_leg==="on"||e.python_leg==="containers"&&s_()}var ta=null,lM;function uM(){return Promise.resolve()}function fM(e){return null}function OTd(){return}function ITd(){return null}function cM(e){return(e??"").toLowerCase().replace(/[^a-z0-9_-]/g,"_").slice(0,63)}function w4(){return null}var Gpo=1e4;function yM(e){let o=process.env.CLAUDE_CODE_DONT_INHERIT_ENV?{}:hi(),s={...o,SHELL:e,GIT_EDITOR:"true",CLAUDECODE:"1",...f$(o)};return Kfo(s),s}var A4="tengu_velvet_tollgate",T4="tengu_crispy_crayon",C4=60000,P4=300,O4='began=$(ps -o lstart= -p "$1") && sleep "$2" && [ "$(ps -o lstart= -p "$1")" = "$began" ] && kill "$1"',_M="CLAUDE_CODE_EXECPATH",M4="tengu_playful_dusk",I4="bot_protected_tengu_linear_stream",L4="bot_protected_tengu_warm_puddle",D4="bot_protected_tengu_reactive_biscuit",F4="bot_protected_tengu_toasty_pine",wM="[[ -n ${ZSH_VERSION:-} || -n ${ZSH_EVAL_CONTEXT:-} ]]";function bM(){return v()!=="windows"&&V(L4,{safe:!0})}function vM(e){return`( ${e} || \\builtin return "$(( $? > 127 ? 2 : $? ))" )`}function na(e){return bM()?`if ${wM}; then ${vM(e)}; else ${e}; fi`:e}var $4="CLAUDE_CODE_INVOKED_SKILLS";function L0a(){let e={};return e[_M]=process.execPath,e}var H4="if local +r -x BUN_ENABLE_CRASH_REPORTING 2>/dev/null; then BUN_ENABLE_CRASH_REPORTING=0; fi; ";function a_(e,o,s,h){if(h)return[`  ARGV0=${o} ${e} ${s}`];let g=o==="ugrep"?H4:"",y=`${g}ARGV0=${o} ${e} ${s}`,E=bM();return[`  if ${E?wM:"[[ -n ${ZSH_VERSION:-} ]]"}; then`,`    ${E?vM(y):y}`,'  elif [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "cygwin" ]] || [[ "$OSTYPE" == "win32" ]]; then',`    ARGV0=${o} ${e} ${s}`,"  else",`    (${g}exec -a ${o} ${e} ${s})`,"  fi"]}function l_(e,o,s=[],h=[],g=[]){let y=s.length>0?`${s.join(" ")} \${1+"$@"}`:'${1+"$@"}',E=na(`command ${e} \${1+"$@"}`),R=v()==="windows",I=R&&V(I4,{safe:!0}),D=fc(Xxe(),R?"claude.exe":"claude"),U=R?fF(D):D,z=h.length>0?["  local _cc_a",'  for _cc_a in ${1+"$@"}; do',`    case "$_cc_a" in ${h.join("|")}) ${E}; return ;; esac`,"  done"]:[],X=qo([U]),q=qo([process.execPath]);return[`function ${e} {`,...z,...V(M4,{safe:!0})?[`  if [[ -x ${q} ]]; then`,...g,...a_(q,o,y,I),`  elif [[ -x ${X} ]]; then`,...g,...a_(X,o,y,I),`  else ${E}; fi`]:[`  local _cc_bin="\${${_M}:-}"`,`  [[ -x $_cc_bin ]] || _cc_bin=${X}`,`  if [[ ! -x $_cc_bin ]]; then ${E}; return; fi`,...g,...a_('"$_cc_bin"',o,y,I)],"}"].join(`
`)}function RM(){let e=h6();if(e.argv0)return{type:"function",snippet:l_("rg",e.argv0)};let o=qo([e.rgPath]),s=e.rgArgs.map((g)=>qo([g]));return{type:"alias",snippet:e.rgArgs.length>0?`${o} ${s.join(" ")}`:o}}var xM="! 'hash' rg 2>/dev/null && ! 'typeset' -f rg >/dev/null 2>&1",W4=[".git",".svn",".hg",".bzr",".jj",".sl"];function G4(){if(!UR())return null;let e=wtr();return["unalias find 2>/dev/null || true","unalias grep 2>/dev/null || true",l_("find","bfs",["-S","dfs","-regextype","findutils-default"],[],pM("find",e)),l_("grep","ugrep",["-G","--ignore-files","--hidden","-I","--encoding=UTF-8",...W4.map((o)=>`--exclude-dir=${o}`)],["-*-filter*","-*-pager*","-*-view*","-*-format-open*","-*-config*","---*","-@*","-*-save-config*","-[Zz]*","-[!-]*[Zz]*","--null","--null-data"],pM("grep",e))].join(`
`)}function pM(e,o){if(o.length===0)return[];let s='${1+"$@"}',h=C(o.map((D)=>Xu(D))),g=new Set;for(let D of o)for(let U=i_(D);U!==i_(U);U=i_(U))g.add(U);let y=h.filter((D)=>!h.some((U)=>U!==D&&D.includes(U))).flatMap((D)=>C([D,D.toLowerCase()])).map((D)=>`*${qo([D])}*`).join("|"),E=[...g,Ts],R=E.flatMap((D)=>D===Ts?[Ts]:[qo([D]),`${qo([D])}/`]).join("|"),I=E.map((D)=>`. -ef ${qo([D])}`).join(" || ");return["    local _cc_word _cc_named _cc_tell _cc_root _cc_here _cc_bare || return 2","    \\builtin unset _cc_word _cc_named _cc_tell _cc_root _cc_here _cc_bare || return 2","    local +i _cc_word _cc_named _cc_tell _cc_root _cc_here _cc_bare","    _cc_named= _cc_tell= _cc_root= _cc_here= _cc_bare=",`    for _cc_word in ${s}; do case "$_cc_word" in ${y}${e==="find"?"|-exec|-execdir|-ok|-okdir|-delete|-rm|-fprint|-fprint0|-fprintf|-fls|-print0":""}) _cc_named=1 ;; ${R}) _cc_root=1 ;; .|./) _cc_here=1 ;;${e==="grep"?" -[rR]*|-[!-]*[rR]*|--recursive|--dereference-recursive) _cc_tell=1 ;; -*) ;; *) _cc_bare=x${_cc_bare:+x} ;;":""} esac; done`,"    _cc_word=",...e==="grep"?["    if [[ -n $_cc_root && ( -n $_cc_here || -z $_cc_bare ) ]]; then _cc_named=1; fi"]:[],e==="find"?`    case "\${1--print}" in -[a-z][a-z]*|'('|'!') _cc_here=1 ;; esac`:"    if [[ $_cc_bare == x ]]; then _cc_here=1; fi","    if [[ -z $_cc_named ]]; then",...e==="find"?rf(o,Xu).map((D)=>`      if [[ -e ${qo([D])} ]]; then _cc_tell=1; set -- ${qo(["-exclude","(","-type","d","-name",Xu(D),"-iname",Xu(D),"-samefile",D,")"])} ${s}; fi`):E.map((D)=>{let U=o.filter((z)=>z.startsWith(D===Ts?Ts:D+Ts)).map((z)=>`--exclude-dir=/${x4(D,z).replace(/[\\*?[\]{}]/g,"\\$&")}`);return`      if [[ ${D===Ts?"-n $_cc_root || ":""}. -ef ${qo([D])} ]]; then set -- ${qo(U)} ${s}; fi`}),`      if [[ -n $_cc_tell && ( -n $_cc_root || ( -n $_cc_here && ( ${I} ) ) ) ]]; then _cc_word=$(printf '%s\\n' ${qo([`${e}: skips ${h.map((D)=>`~/Library/${D}`).join(" and ")} (data from other apps). To search one, give its path.`])} >&2) || true; fi`,"    fi"]}var z4=["HUP","INT","QUIT","ILL","TRAP","ABRT","EMT","FPE","KILL","BUS","SEGV","SYS","PIPE","ALRM","TERM","URG","STOP","TSTP","CONT","CHLD","TTIN","TTOU","IO","XCPU","XFSZ","VTALRM","PROF","WINCH","INFO","USR1","USR2"],uc="command env -u GREP_OPTIONS LC_ALL=C grep -a";function K4(){let o=v(),s=(o==="macos"||o==="linux")&&S("tengu_snappy_parasol",!1),h=s&&o==="linux";return["unalias pkill 2>/dev/null || true","function pkill {",'  if [ -n "${CLAUDE_PID:-}" ] && [ -r "/proc/${CLAUDE_PID}/comm" ]; then','    local _cc_skip="" _cc_a',"    local -a _cc_probe=()",...h?["    _cc_skip= _cc_probe=()"]:[],'    for _cc_a in ${1+"$@"}; do','      if [ -n "$_cc_skip" ]; then _cc_skip=""; continue; fi','      case "$_cc_a" in',"        --signal) _cc_skip=1 ;;","        --signal=*|-e|--echo) ;;","        -[0-9]*) ;;",...h?["        -USR[12]|-usr[12]|-hup|-int|-quit|-kill|-term|-stop|-cont|-sig[a-z]*) ;;"]:[],'        -[PUGOF]?*) _cc_probe+=("$_cc_a") ;;',"        -[ABCDEFGHIJKLMNOPQRSTUVWXYZ][ABCDEFGHIJKLMNOPQRSTUVWXYZ0-9]*) ;;",'        *) _cc_probe+=("$_cc_a") ;;',"      esac","    done",'    if command pgrep ${_cc_probe[@]+"${_cc_probe[@]}"} 2>/dev/null | command grep -qx "${CLAUDE_PID}"; then',"      printf 'pkill: refusing to run \u2014 this pattern matches the Claude CLI process (PID %s). Narrow the pattern, or target your own children with `pkill -P $$ ...`.\\n' \"${CLAUDE_PID}\" >&2","      return 1","    fi",...[],...AM()?[...d_("pkill","    ")]:[],...Ih()&&TM()?['    local _cc_full=""','    for _cc_a in ${_cc_probe[@]+"${_cc_probe[@]}"}; do','      case "$_cc_a" in','        -[no]*|-[!-]*[no]*|--[no]*) _cc_full=""; break ;;',"        -f*|-[!-]*f*|--fu*) _cc_full=1 ;;","      esac","    done",'    if [ -n "$_cc_full" ]; then',...d_("pkill","      "),'      if [ "${1-}" = --ignore-ancestors ] && ! typeset -f pgrep >/dev/null && command pgrep ${_cc_probe[@]+"${_cc_probe[@]}"} 2>/dev/null | command grep -qx "$$"; then',`        function pgrep { ${na('command pgrep --ignore-ancestors ${1+"$@"}')}; }`,`        function pidwait { ${na('command pidwait --ignore-ancestors ${1+"$@"}')}; }`,"      fi","    fi"]:[],...h?["    local _cc_found _cc_app _cc_status","    _cc_app=",'    _cc_found="$(command pgrep -l ${_cc_probe[@]+"${_cc_probe[@]}"} 2>/dev/null || true)"',`    if [[ "$_cc_found" == *" claude-desktop"* ]] && case x in X) false ;; esac && [ "$(printf '%s\\n' \${1+"$@"} | ${uc} -cE 'laude.{0,4}esk|^-([^-]*[Fv]|[AHefinox]*p|[Acefinox]+H|H([^U]|$)|io$|-(in|pi|re))' || true)" = 0 ]; then`,`      _cc_app="$(printf '%s\\n' "$_cc_found" | LC_ALL=C command sed -n 's/^\\([0-9][0-9]*\\) claude-desktop$/\\1/p' | command paste -sd, - || true)"`,"    fi",'    if [ -n "$_cc_app" ] && [[ "$(command pkill --help 2>&1)" == *--pidfile* ]]; then',"      _cc_status=0",[`      printf '%s\\n' "$_cc_found" | LC_ALL=C command sed -n 's/^\\([1-9][0-9]\\{0,6\\}\\) .*/\\1/p' 2>/dev/null | command /bin/sh -c 'set +e -C; umask 077; f=/proc/self/fd/3`,'{ n="$(command mktemp -u -p /dev/shm)" && command exec 3> "$n" && command rm -f -- "$n" && [ -f "$f" ] && echo >| "$f"; } 2>/dev/null || exit 125','echo "pkill: skipped PID $0 to keep Claude for Linux running." >&2','s=1; while [ $s -lt 2 ] && read -r p; do case ",$0," in *",$p,"*) continue ;; esac; echo "$p" >| "$f"; command pkill -F "$f" "$@" </dev/null; r=$?; [ $r = 1 ] || s=$r; done; exit $s\' "$_cc_app" ${1+"$@"} || _cc_status=$?'].join("; "),'      [ "$_cc_status" = 125 ] || return "$_cc_status"',"    fi"]:[],"  fi",...s&&o==="macos"?["  local _cc_signal _cc_first _cc_pids _cc_app","  _cc_first=0 _cc_pids= _cc_app=",'  _cc_signal="$(printf %s "${1:-}" | LC_ALL=C command tr a-z A-Z 2>/dev/null || true)"','  case "$_cc_signal" in',`    -[0-9]|-[0-9][0-9]|${z4.map((g)=>`-${g}|-SIG${g}`).join("|")}) _cc_first=1 ;;`,"    *) _cc_signal=-TERM ;;","  esac",`  if ! (shift "$_cc_first"; printf '%s\\n' \${1+"$@"}) | ${uc} -E '^[\\^]?Claude[^/]*$|Claude[^/]*([.][]]?app| Helper)|^-([LSafilnovx]*[Fd]|$)' >/dev/null; then`,'    _cc_pids="$(shift "$_cc_first"; command pgrep ${1+"$@"} 2>/dev/null || true)"',"  fi",`  [ "$(printf '%s\\n' "$_cc_pids" | ${uc} -cvx '[0-9][0-9]*' || true)" = 0 ] || _cc_pids=""`,'  if [ -n "$_cc_pids" ]; then',`    _cc_app="$(LC_ALL=C command pgrep -a '^Claude( Help.*)?$' 2>/dev/null | ${uc} -xF "$_cc_pids" || true)"`,"  fi",'  if [ -n "$_cc_app" ]; then',`    printf 'pkill: skipped PID %s to keep Claude for Mac running.\\npkill: put options first. macOS reads later ones as patterns.\\n' "$(printf '%s\\n' "$_cc_app" | command paste -sd, -)" >&2`,`    printf '%s\\n' "$_cc_pids" | { ${uc} -vxF "$_cc_app" || true; } | command env LC_ALL=C /bin/sh -c 'exec 3>&1; s=1; while read -r p; do if e="$(env kill "$0" "$p" 2>&1 >&3)"; then s=0; else case "$e" in *"No such process"*) ;; *"not permitted"*) echo "pkill: operation not permitted on PID $p. Check its owner." >&2 ;; *) echo "pkill: unable to send $0 to PID $p. Check the signal." >&2 ;; esac; fi; done; exit $s' "\${_cc_signal/#-SIG/-}"`,"    return $?","  fi"]:[],'  command pkill ${1+"$@"}',"}"].join(`
`)}function AM(){return(Cn()||!1)&&TM()}function TM(){return S("tengu_dreamy_sunbeam",!0)}function d_(e,o){return[`${o}case "$(command ${e} --help 2>&1)" in`,`${o}  *--ignore-ancestors*) set -- --ignore-ancestors \${1+"$@"} ;;`,`${o}esac`]}function V4(){if(!AM())return null;return["pgrep","pidwait"].flatMap((e)=>[`unalias ${e} 2>/dev/null || true`,`if command -v ${e} >/dev/null 2>&1; then`,`  function ${e} {`,...d_(e,"    "),`    ${na(`command ${e} \${1+"$@"}`)}`,"  }","fi"]).join(`
`)}function q4(e){return""}function Y4(){return null}function MTd(){return null}function f_(e){let o=hrr(e),s=o===void 0?".profile":`.${o}rc`,h=fc(Ps.homedir(),s);return h}var CM="tengu_gentle_pumice",PM=`declare -F | while read func; do
        func=\${func##* } # the name: the last word of each declare -F line
        # declare reads a name starting with - or + as an option, and eval one starting with -; other names need no "--"
        if [[ "$func" == [-+]* ]]; then
          printf 'eval -- %q > /dev/null 2>&1\\n' "$(declare -f -- "$func")" >> "$SNAPSHOT_FILE"
        else
          [[ "$func" == _[!_]* ]] ||
            printf 'eval %q > /dev/null 2>&1\\n' "$(declare -f "$func")" >> "$SNAPSHOT_FILE"
        fi
      done`,OM=`declare -F | (
        trap - DEBUG
        ((BASH_VERSINFO[0] * 100 + BASH_VERSINFO[1] >= 501)) &&
        __cc_all=$(
          __cc_count=0
          while [[ "$__cc_count" != none ]] && builtin read func; do
            func=\${func##* }
            if [[ -z "$func" || "$func" == [-+]* ]]; then
              __cc_count=none
            elif [[ "$func" != _[!_]* ]]; then
              declare -f "$func"
              builtin printf '\\037'
              __cc_count=$((__cc_count + 1))
            fi
          done
          builtin printf %s "$__cc_count"
        ) &&
        set -f &&
        IFS=$'\\037' &&
        set -- $__cc_all &&
        [[ "\${!#}" == "$(($# - 1))" ]] &&
        set -- "\${@:1:$# - 1}" &&
        (($#)) &&
        printf 'eval %q > /dev/null 2>&1\\n' "\${@%$'\\n'}" >> "$SNAPSHOT_FILE"
      ) || ${PM}`,X4=`__cc_read=
      if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" ]] && [[ ! -o keyword && ! -o functrace ]] &&
        ((BASH_VERSINFO[0] * 100 + BASH_VERSINFO[1] >= 502)) &&
        ! { declare -F alias || declare -F declare || declare -F exec || declare -F local ||
          declare -F printf || declare -F set || declare -F unset; } > /dev/null; then
        _cc_read() {
          \\local - IFS=$'\\n' __cc_all= __cc_line= __cc_fd= __cc_count=0 &&
          \\set -f &&
          \\unset __cc_aliases __cc_functions &&
          __cc_aliases=() &&
          alias >| "$SNAPSHOT_FILE" &&
          __cc_all=$(< "$SNAPSHOT_FILE") &&
          \\set -- $__cc_all &&
          if [[ "$__cc_all" != *$'\\n\\n'* && "$__cc_all" != *$'\\r'* ]] && (($# <= 1000)); then
            for __cc_line; do
              if [[ "\${__cc_line#*"='winpty "}" == "$__cc_line" ]]; then
                __cc_aliases+=("alias -- \${__cc_line#"alias "}")
              fi
            done
            __cc_read+=a
          fi &&
          declare -F >| "$SNAPSHOT_FILE" &&
          __cc_all=$(< "$SNAPSHOT_FILE") &&
          \\exec {__cc_fd}>| "$SNAPSHOT_FILE" &&
          for __cc_line in $__cc_all; do
            __cc_line=\${__cc_line##* }
            if [[ -z "$__cc_line" || "$__cc_line" == [-+]* ]]; then
              __cc_count=none
            elif [[ "$__cc_count" != none && "$__cc_line" != _[!_]* ]]; then
              declare -f "$__cc_line" >&"$__cc_fd"
              \\printf '\\037' >&"$__cc_fd"
              __cc_count=$((__cc_count + 1))
            fi
          done &&
          \\exec {__cc_fd}>&- &&
          __cc_all=$(< "$SNAPSHOT_FILE") &&
          IFS=$'\\037' &&
          \\set -- $__cc_all &&
          [[ "$__cc_count" == "$#" ]] &&
          __cc_functions=("\${@%$'\\n'}") &&
          __cc_read+=f
        }
        _cc_read || :
        \\unset -f _cc_read
      fi`,J4=`if [[ "$__cc_read" == *f ]]; then
        if ((\${#__cc_functions[@]})); then
          \\printf 'eval %q > /dev/null 2>&1\\n' "\${__cc_functions[@]}" >> "$SNAPSHOT_FILE"
        fi
      else
        ${OM}
      fi`,Q4=`[[ "$__cc_read" == a* ]]; then
        if ((\${#__cc_aliases[@]})); then
          \\printf '%s\\n' "\${__cc_aliases[@]}" >> "$SNAPSHOT_FILE"
        fi
      elif`;function MM(){return`set -o | ${Tr("awk")} '($2 == "on" && $1 != "keyword") || $1 == "monitor" {print "set -o " $1}' >> "$SNAPSHOT_FILE"`}function Z4(){let e=MM();return`if declare -F set > /dev/null || declare -F shopt > /dev/null; then
        ${e}
      elif \\shopt -uo keyword; [[ -o monitor ]]; then
        \\shopt -pso >> "$SNAPSHOT_FILE" || ${e}
      else
        \\set -o monitor
        \\shopt -pso >> "$SNAPSHOT_FILE" || ${e}
        \\set +o monitor
      fi`}function g_(e){return v()!=="macos"&&e.endsWith(".bashrc")}function eX(e){return g_(e)&&S(CM,!0)}function IM(e){return e.replace(/^[ \t]*(?:#.*)?\n|^[ \t]+/gm,"")}function tX(e,o){let s=e.endsWith(".zshrc"),h=v()!=="macos"&&S(CM,!0),g="";if(s)g+=`
      echo "# Functions" >> "$SNAPSHOT_FILE"

      # Force autoload all functions first
      typeset -f > /dev/null 2>&1

      # Now get user function names - filter completion functions (single underscore prefix)
      # but keep double-underscore helpers (e.g. __zsh_like_cd from mise, __pyenv_init)
      typeset +f | ${Tr("grep")} -vE '^_[^_]' | while read func; do
        typeset -f "$func" >> "$SNAPSHOT_FILE"
      done
    `;else g+=`
      # shopt before functions: a body using extglob/globstar syntax only
      # re-parses with the option on.
      echo "# Shopt" >> "$SNAPSHOT_FILE"
      shopt -p >> "$SNAPSHOT_FILE"

      echo "# Functions" >> "$SNAPSHOT_FILE"

      # Force autoload all functions first
      declare -f > /dev/null 2>&1

      # Now get user function names - filter completion functions (single underscore prefix)
      # but keep double-underscore helpers (e.g. __zsh_like_cd from mise, __pyenv_init)
      # One eval per function so a body that no longer parses (rc=2, not fatal
      # in non-POSIX bash) drops only itself. The %q literal needs no fork
      # at source time, unlike a base64 command substitution.
      ${o?J4:h?OM:PM}
    `;if(s)g+=`
      echo "# Shell Options" >> "$SNAPSHOT_FILE"
      setopt | command ${Tr("awk")} 'NF == 1 || $2 == "on" { print "setopt " $1 }' | ${Tr("head")} -n 1000 >> "$SNAPSHOT_FILE"
    `;else g+=`
      echo "# Shell Options" >> "$SNAPSHOT_FILE"
      ${g_(e)?Z4():MM()}
      echo "shopt -s expand_aliases" >> "$SNAPSHOT_FILE"
    `;let y=s?`alias | ${Tr("sed")} -e '1001,$d' -e 's/^alias //g' -e 's/^/alias -- /'`:`\\alias -p | ${Tr("sed")} -e '1001,$d' -e 's/^alias -- /alias /' -e 's/^alias /alias -- /'`;return g+=`
      echo "# Aliases" >> "$SNAPSHOT_FILE"
      # Filter out winpty aliases on Windows to avoid "stdin is not a tty" errors
      # Git Bash automatically creates aliases like "alias node='winpty node.exe'" for
      # programs that need Win32 Console in mintty, but winpty fails when there's no TTY
      if ${o?Q4:""} [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "cygwin" ]]; then
        # sed, not grep -v, whose exit 1 when no alias is left ends this script under errexit and pipefail.
        # Every line gets "alias -- " here: the filter works by line, so it can leave part of a multi-line alias behind.
        # The hold space gains an x for each line kept, so that one sed stops at the 1,000th of them (10 times 100: a sed may count to 255 only).
        alias | sed -e "/='winpty /d" -e x -e '/^\\(x\\{100\\}\\)\\{10\\}/{x;d;}' -e 's/^/x/' -e x -e 's/^alias //g' -e 's/^/alias -- /' >> "$SNAPSHOT_FILE"
      else
        ${y} >> "$SNAPSHOT_FILE"
      fi
  `,IM(g)}async function mM(e){let o=await Qy(e,["-lc",'echo "$PATH"'],{reject:!1,timeout:Gpo}),s=(o.stdout??"").trim(),h=s.split(`
`).at(-1)?.trim()??"";if(o.exitCode===0&&h.startsWith("/")&&!h.includes(";"))return h;let g=o.stderr??"";t(`Shell snapshot: ${e} -lc 'echo "$PATH"' gave no usable PATH (exit code ${o.exitCode??"none"}, timed out: ${o.timedOut===!0}, output empty: ${s===""}). The snapshot will take PATH from the shell that creates it.`,{level:"warn"}),t(`Shell snapshot: PATH probe stderr (${g.length} chars): ${g}`),l("tengu_shell_snapshot_path_probe_failed",{timed_out:o.timedOut===!0,exit_code:o.exitCode,empty_output:s===""});return}var Ju="--- claude-code-shell-exports ---",LM=new Set("PWD OLDPWD SHLVL _ GIT_EDITOR CLAUDECODE AWKPATH AWKLIBPATH".split(" ")),nX=/^(?:ACLOCAL_PATH|CONFIG_SITE|DISPLAY|EXEPATH|HOME|HOSTNAME|INFOPATH|LANG|LC_\w+|MANPATH|MINGW_\w+|MSYS\w*|ORIGINAL_\w+|PATH|PKG_CONFIG_\w+|PLINK_PROTOCOL|PRINTER|PS1|SSH_ASKPASS|TEMP|TERM|TMP|TMPDIR|TZ|USER|XDG_DATA_DIRS)$/;function rX(){return`
      printf '\\n%s\\n' '${Ju}'
      command ${Tr("awk")} 'BEGIN {
        for (name in ENVIRON) {
          value = ENVIRON[name]; size += length(name) + length(value)
          gsub(/%/, "%25", value); gsub(/\\n/, "%0A", value); gsub(/\\r/, "%0D", value)
          report = report name "=" value "\\n"
        }
        if (size <= 262144) printf "%s", report
      }'
      printf '%s\\n' '${Ju}'
`}function Tr(e){return qo([aT(e)])}function oX(e){let o=new Map,s=hi(),h=e.split(`
`),[g,y,...E]=h.flatMap((R,I)=>R===Ju?[I]:[]);for(let R of y===void 0||E.length>0?[]:h.slice(g+1,y)){let I=R.slice(0,Math.max(R.indexOf("="),0));if(/^[A-Za-z_][A-Za-z0-9_]*$/.test(I)&&s[I]===void 0&&!LM.has(I)&&!zRe(I)&&!R.includes("\uFFFD"))o.set(I,R.slice(I.length+1).replace(/%(25|0A|0D)/g,(D,U)=>U==="25"?"%":U==="0A"?`
`:"\r"))}return o}function DM(e){let o=e.type==="function"?["# Check for rg availability",`if ${xM}; then`,`  ${e.snippet}`,"fi"]:[],s=G4();if(s!==null)o.push("# Shadow find/grep with embedded bfs/ugrep",s);o.push("# Shadow pkill to refuse patterns matching the CLI process",K4());let h=V4();if(h!==null)o.push("# Shadow pgrep and pidwait to leave their own ancestors out of the results",h);return o}function sX(e,o){let s=hll()??r.PATH,h=v()==="windows",{appended:g,path:y}=ac(h?void 0:s,e,":"),E=RM(),R="",I=`CLAUDE_CODE_END_${Math.random().toString(36).substring(2,18)}`,D=DM(E);switch(E.type){case"alias":{let U=E.snippet.replaceAll("'","'\\''");R+=`
      # Check for rg availability
      echo "# Check for rg availability" >> "$SNAPSHOT_FILE"
      echo "if ${xM}; then" >> "$SNAPSHOT_FILE"
      echo '  alias rg='"'${U}'" >> "$SNAPSHOT_FILE"
      echo "fi" >> "$SNAPSHOT_FILE"
    `;break}case"function":break}if(!h)D.push(`export PATH=${qo([y])}`);if(R+=g_(o)?`
      __cc_lines=${qo([D.join(`
`)])}
      if declare -F printf > /dev/null; then
        ${Tr("cat")} >> "$SNAPSHOT_FILE" <<< "$__cc_lines"
      else
        \\printf '%s\\n' "$__cc_lines" >> "$SNAPSHOT_FILE"
      fi
      unset __cc_lines
  `:`
      ${Tr("cat")} >> "$SNAPSHOT_FILE" << '${I}'
${D.join(`
`)}
${I}
  `,h){let U=g.length>0?`
      for __cc_dir in ${qo(g)}; do
        case ":$__cc_path:" in *":$__cc_dir:"*) ;; *) __cc_path=\${__cc_path:+$__cc_path:}$__cc_dir ;; esac
      done`:"";R+=`

      # Add PATH to the file, as this shell has it, plus missing plugin dirs
      __cc_path=$PATH${U}
      builtin printf 'export PATH=%q\\n' "$__cc_path" >> "$SNAPSHOT_FILE"
      unset __cc_path __cc_dir
  `}return R}function NM(e,o,s,h,g,y,E=!0){let R=f_(e),I=R.endsWith(".zshrc"),D=E&&s&&eX(R),U=s?tX(R,D):!I?'echo "shopt -s expand_aliases" >> "$SNAPSHOT_FILE"':"",z=sX(h,R),X=`SNAPSHOT_FILE=${qo([o])}
      ${I&&y?"TTY=/dev/tty":""}
      ${s?`source "${R}" < /dev/null`:"# No user config file to source"}
      ${_7o()?NQr:""}
      ${g?rX():""}
      ${v()==="windows"?"\\builtin compgen -e 2>/dev/null || true":""}
      ${D?IM(X4):""}

      # First, create/clear the snapshot file
      echo "# Snapshot file" >| "$SNAPSHOT_FILE"

      # When this file is sourced, we first unalias to avoid conflicts
      # This is necessary because aliases get "frozen" inside function definitions at definition time,
      # which can cause unexpected behavior when functions use commands that conflict with aliases
      echo "# Unset all aliases to avoid conflicts with functions" >> "$SNAPSHOT_FILE"
      echo "unalias -a 2>/dev/null || true" >> "$SNAPSHOT_FILE"

      ${U}

      ${z}

      # Exit silently on success, only report errors
      if [ ! -f "$SNAPSHOT_FILE" ]; then
        echo "Error: Snapshot file was not created at $SNAPSHOT_FILE" >&2
        exit 1
      fi
    `;return D&&!_Nn(X,[])?NM(e,o,s,h,g,y,!1):X}function nci(){return za()}var iX=".zshenv .zprofile .zshrc .zlogin .bash_profile .bash_login .profile .bashrc",aX=/(?:^|[ \t])#.*|GPG_TTY=\S+/gm,lX=/\/dev\/tty\b|tty=|-o *tty?\b|\b(?:TTY|COLUMNS|LINES)\b|ZDOTDIR=/;async function cX(e){try{let o=await h_(e);return!o.isFile()||o.size>262144||lX.test((await v4(e,"utf8")).replace(aX,""))}catch{return!1}}async function dX(){let e=Promise.all(iX.split(" ").map((o)=>cX(fc(Ps.homedir(),o)))).then((o)=>o.includes(!0));return hi().ZDOTDIR!==void 0||ie(e,1000).then((o)=>o??!0)}function uX(e,o,{timeout:s,maxBuffer:h,...g},y){let E=gM(e,o,{...g,detached:!0,stdio:"pipe"}),R={stdout:"",stderr:""},I=null,D=!1,U=!1,z=()=>{E.stdout?.destroy(),E.stderr?.destroy()},X=()=>{D=!0,z(),E.kill()},q=setTimeout(X,s),Z=Ht(X),te=(re,ge)=>{if(U)return;if(U=!0,clearTimeout(q),Z(),I===null&&(re!==0||ge!==null))I=Object.assign(Error("Command failed"),{code:re,signal:ge,killed:D});y(I,R.stdout,R.stderr)};for(let re of["stdout","stderr"]){let ge=0;E[re]?.setEncoding("utf8").on("data",(Se)=>{if(ge+=Buffer.byteLength(Se),ge<=h){R[re]+=Se;return}I??=Object.assign(RangeError("maxBuffer length exceeded"),{code:"ERR_CHILD_PROCESS_STDIO_MAXBUFFER"}),X()})}E.once("error",(re)=>{I??=re,te(null,null)}),E.once("exit",(re)=>{if(re)setTimeout(setImmediate,100,z)}),E.once("close",te)}function hM(e){Ht(async()=>{try{await ne().unlink(e),t(`Cleaned up session snapshot: ${e}`)}catch(o){t(`Error cleaning up session snapshot: ${o}`)}})}function fX(e,o,s){let h={areAbsent:!1};Promise.allSettled(cc().map((E)=>h_(E))).then((E)=>{h.areAbsent=E.every((R)=>R.status==="rejected"&&Y(R.reason))});let y=setTimeout((E,R,I,D)=>{if(!E.areAbsent||R.exitCode!==null){I.stop();return}R.once("exit",()=>setTimeout(setImmediate,100,I.stop)),D(I)},Gpo,h,e,{path:o,stop:()=>{e.stdout?.destroy(),e.stderr?.destroy(),e.kill()}},s);e.once("error",()=>clearTimeout(y)),e.once("close",()=>clearTimeout(y))}var DTd=async(e,o=[],s=!1,h)=>{if(CC())return;if(s&&nci()&&await dX()){t("Shell snapshot: left for the first command to build");return}let g=hrr(e)??"sh";t(`Creating shell snapshot for ${g} (${e})`);let y=Promise.withResolvers(),E=new Promise(async(R)=>{try{let I=f_(e);t(`Looking for shell config file: ${I}`);let D=await Ip(I);if(!D)t(`Shell config file not found: ${I}, creating snapshot with Claude Code defaults only`);let U=Date.now(),z=Math.random().toString(36).substring(2,8),X=fc(rt(),"shell-snapshots");t(`Snapshots directory: ${X}`);let q=tv(j()),Z=fc(X,`snapshot-${g}-${U}-${z}${q!==void 0?`-${q}`:""}.sh`);await E4(X,{recursive:!0});let te=Pi()&&v()!=="windows",re=v()==="windows",ge=re?o.map(fF):o,Se=RM(),Ae=re&&g==="bash"&&Se.type==="function"&&tM()?r_(e,X):void 0;if(Ae!==void 0){let Ze=await ie(Ae,P4);if(c("shell_login_path_reuse",{outcome:p(Ze?.outcome??"slow")}),Ze?.outcome==="reused"){let{path:nt}=ac(Ze.path,ge,":"),st=await R4(Z,["# Snapshot file","# Unset all aliases to avoid conflicts with functions","unalias -a 2>/dev/null || true","shopt -s expand_aliases",...DM(Se),`export PATH=${qo([nt])}
`].join(`
`)).then(()=>!0,()=>!1);if(Ze.isCheckDue)W(5000,void 0,{unref:!0}).then(()=>rM(e,X,mM));if(st){hM(Z),R(Z);return}}}let be=re?mM(e):void 0;if(be?.catch(()=>{}),re&&!S(A4,!0))await be;let $e=s&&!0,le=NM(e,Z,D,ge,te,s&&nci());t(`Creating snapshot at: ${Z}`),t(`Commands wait up to ${Gpo}ms`);let We=lAs("shell",e,["-c","-l",le]),_e=yM(e),Me=!1,Je=re&&h!==void 0&&!r.CLAUDE_CODE_DISABLE_SHELL_HEAD_START&&S(T4,!0)?(Ze)=>{Me=!0,h(Ze),y.resolve(void 0)}:void 0;($e?uX:(Ze,nt,st,dt)=>{let lt=b4(Ze,nt,{...st,encoding:"utf8"},dt);if(!re){let Ke=Date.now()+st.timeout,Rt=L$(()=>{let tt=Math.ceil((Ke-Date.now())/1000);try{gM("/bin/sh",["-c",O4,"sh",`${lt.pid}`,`${Math.max(tt,0)}`],{cwd:"/",env:tT(),detached:!0,stdio:"ignore",windowsHide:!0}).once("error",()=>{}).unref()}catch{}},{alwaysLast:!0});lt.once("error",Rt).once("exit",Rt)}if(Je!==void 0)fX(lt,E,Je)})(We.command,We.args,{env:_e,timeout:Je===void 0?Gpo:C4,maxBuffer:1048576,windowsHide:!0,...We.options},async(Ze,nt,st)=>{if(Ze){let dt=Ze;if(t(`Shell snapshot creation failed: ${Ze.message}`),t("Error details:"),t(`  - Error code: ${dt?.code}`),t(`  - Error signal: ${dt?.signal}`),t(`  - Error killed: ${dt?.killed}`),t(`  - Shell path: ${e}`),t(`  - Config file: ${f_(e)}`),t(`  - Config file exists: ${D}`),t(`  - Working directory: ${ue()}`),t(`  - Claude home: ${rt()}`),t(`Full snapshot script:
${le}`),nt)t(`stdout output (${nt.length} chars):
${nt.split(Ju)[0]}`);else t("No stdout output captured");if(st)t(`stderr output (${st.length} chars): ${st}`);else t("No stderr output captured");t(`Failed to create shell snapshot: ${Ze.message}`,{level:"error"});let lt=dt?.signal?Ps.constants.signals[dt.signal]:void 0;l("tengu_shell_snapshot_failed",{stderr_length:st?.length||0,has_error_code:!!dt?.code,error_signal_number:lt,error_killed:dt?.killed}),R(void 0)}else{let dt;try{dt=(await h_(Z)).size}catch{}if(dt!==void 0){if(t(`Shell snapshot created successfully (${dt} bytes)`),hM(Z),Me){let lt=new Set(Object.keys(_e).map((tt)=>tt.toUpperCase())),Ke=nt.toUpperCase().split(/\s+/),Rt=Ke.filter((tt)=>tt!==""&&!lt.has(tt)&&!LM.has(tt)&&!nX.test(tt));if(Rt.length>0||!Ke.includes("PATH")){t(`Late shell snapshot left unused: start-up files export ${Rt.length} names that it lacks`),R(void 0);return}}try{let lt=await be;if(lt!==void 0){let{path:Ke}=ac(lt,ge,":");await k4(Z,`export PATH=${qo([Ke])}
`),Ae?.then(({file:Rt})=>Rt===void 0?void 0:o_(Rt,lt))}}catch(lt){t(`Shell snapshot keeps the creation shell's PATH: ${lt}`)}if(te)vDd(oX(nt));R(Z)}else{t(`Shell snapshot file not found after creation: ${Z}`),t(`Checking if parent directory still exists: ${X}`);try{let lt=await ne().readdir(X);t(`Directory contains ${lt.length} files`)}catch{t(`Parent directory does not exist or is not accessible: ${X}`)}l("tengu_shell_unknown_error",{}),R(void 0)}}})}catch(I){if(t(`Unexpected error during snapshot creation: ${I}`,{level:"error"}),I instanceof Error)t(`Error stack trace: ${I.stack}`);l("tengu_shell_snapshot_error",{}),R(void 0)}});return Promise.race([E,y.promise])},pX=/^([A-Za-z_][A-Za-z0-9_]*)=/;async function LTd(e,o){let h=V(D4,{safe:!0}),g=new AbortController,y=h?L$(()=>g.abort()):void 0;try{let E=yM(e),R=V(F4,{safe:!0})?{...E,...L0a(),...{},CLAUDE_CODE_CHILD_NOTES_DIR:Ps.devNull,...C5e({sessionId:EQ(),effortLevel:Ppo(STe())??"high",isDisplayOnly:!0,source:"agent"})}:void 0,I=[],D,U=_7o()?`${NQr} && ${Tr("env")}`:Tr("env");try{for(let X of[E,...R?[R]:[]]){let q=await Qy(e,["-c",U],{detached:h||o!==void 0,...h&&{signal:g.signal},reject:!1,timeout:Gpo,maxBuffer:1048576,extendEnv:!1,env:X});if(q.exitCode!==0||!q.stdout){D=`exit=${q.exitCode} stderr=${q.stderr?.slice(0,200)}`;break}I.push(new Set(q.stdout.split(`
`).flatMap((Z)=>Z.match(pX)?.[1]??[])))}}finally{y?.()}if(await o,D!==void 0){t(`Spawn-env probe failed: ${D}`),_pi(null);return}let z=C(I.flatMap((X)=>[...X]));t(`Spawn-env probe captured ${z.length} keys`),_pi(z,z.filter((X)=>!I.every((q)=>q.has(X))))}catch(E){t(`Spawn-env probe error: ${E}`),_pi(null)}}import{createHash as mX,randomBytes as hX}from"crypto";import{constants as gX}from"fs";import{access as yX,mkdir as _X,open as SX,readdir as wX,realpath as w_,rm as bX,writeFile as kX}from"fs/promises";import{homedir as EX}from"os";import{basename as vX,dirname as HM,join as Qn}from"path";var RX="tengu_typed_hummingbird",xX=1000,FM=4096,AX=64,TX=60000,CX=5000,BM=1e4,PX=1e4,OX="Not run: couldn't set up the rm check. Run each rm as its own command, with full paths and no variables or wildcards.",S_={log:{outcome:"would_refuse",refuse:!1},refuse:{outcome:"refused",refuse:!0},direct:{outcome:"allowed_direct_command",refuse:!1},checked:{outcome:"refused_when_run",refuse:!0}},MX=["root","many_root_entries","system_folder","own_folder","many_system_folder_entries","check_stopped","no_working_folder","kept_folder","all_of_kept_folder"],UM="first_rm_seen",IX=new Set([UM,...Object.values(S_).flatMap(({outcome:e})=>MX.map((o)=>`${e}_${o}`))]),ef=new G(()=>({installing:void 0,retryAt:0,logged:new Set,callsToCheck:new Set}));async function mc(e,o){if(!e.logged.has(o))e.logged.add(o),await qs("bash_rm_guard",o)}function LX(){return hZ(RX,{safe:"off",others:["log","refuse"]})}function Qu(e,o,s=[]){return Kce(()=>import.meta.require("