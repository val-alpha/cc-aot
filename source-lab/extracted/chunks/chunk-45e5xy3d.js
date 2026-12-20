// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-45e5xy3d.js
// Offset: 185653902
// Region: 185653932 to 185654645

").inProcessBuiltinRefusal(e,n):void 0);return t&&Promise.reject(t)}async function Q4(e,n,t,o=!1,i=()=>!1){let{name:s,arguments:r}=n,d=m(e,o?n.name:void 0)??T(e)??g(e,s)??(eae({name:s,mcpInfo:{serverName:e.name,toolName:s}})?Promise.reject(new A("Nothing was saved or uploaded. This browser tool needs a permission check on each call, and this way of calling it skips that check. Only an ordinary tool call can run it.","browser pane file tool called outside its permission check")):void 0),u=d===void 0?_(e,s,r,t):void 0,a=u===void 0?n:{...n,name:s,..."arguments"in n&&{arguments:u.sent??r}};if(u!==void 0)await u.held;let l=u===void 0?t:M(t,u.waited());if(l===R)throw O(e,s);let c=await(d??import.meta.require("