// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-0ny4wzss.js
// Offset: 185583580
// Region: 185583610 to 185585884

").BRIEF_TOOL_NAME,K=new Set([$P,ac,dtt]),Y=`Fetches full schema definitions for deferred tools so they can be called.

Deferred tools appear by name in <system-reminder> messages.`,z=`Fetches full schema definitions for deferred tools so they can be called.

Deferred tools appear by name in a message from the system.`,X=" Until fetched, only the name is known \u2014 there is no parameter schema, so the tool cannot be invoked.",J=` Until fetched, only the name is known \u2014 there is no parameter schema, so calling the tool fails with InputValidationError. When any instruction, system reminder, or other tool's description names a deferred tool, fetch it with query "select:<name>" before calling it.`,Q=` This tool takes a query, matches it against the deferred tool list, and returns the matched tools' complete JSONSchema definitions inside a <functions> block. Once a tool's schema appears in that result, it is callable exactly like any tool defined at the top of the prompt.

Result format: each matched tool appears as one <function>{"description": "...", "name": "...", "parameters": {...}}</function> line inside the <functions> block \u2014 the same encoding as the tool list at the top of this prompt.

Query forms:
- "select:Read,Edit,Grep" \u2014 fetch these exact tools by name
- "notebook jupyter" \u2014 keyword search, up to max_results best matches
- "+slack send" \u2014 require "slack" in the name, rank by remaining terms`;function Lse(e,o,n){return p(e.name)??_2t(e,o,n)}function _2t(e,o,n={}){if(e.alwaysLoad===!0||Uht(e))return!1;if(Vts(e,o))return!1;if(n.isCodeModeOnly??=GQ())return!1;return N(e,n)}function QNa(e){let o=p(e.name);if(o!==void 0)return o;if(e.alwaysLoad===!0||Uht(e)||Vts(e))return!1;return N(e,{})}function N(e,o){if(e.isMcp===!0&&!yI(e))return!0;if((o.areRareBuiltinsDeferred??=$zd())&&JR(e,K))return!0;if(o.guidance??=Yir(),JR(e,o.guidance.defer)&&R(e,o.guidance)!==void 0)return!0;return e.shouldDefer===!0}function Vts(e,o){return x(e,o)||Z(e)||M(e)}function C(){return Bzd((e)=>bQ(Uo(),typeof e==="string"?nn(e):Uc()))}function x(e,o=h$(),n=!1){if(o.length>0&&JR(e,o)&&!(n&&e.isMcp!==!0&&C()))return!0;if(e.isMcp===!0)return!1;if(e.name===vr)return!0;if(e.name===Ga)return!0;if(e.name===_t){let t=import.meta.require("