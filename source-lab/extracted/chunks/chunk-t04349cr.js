// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-t04349cr.js
// Offset: 218591051
// Region: 218591081 to 218591767

");a.push(new g)}else throw Error(`Unknown exporter type set in OTEL_METRICS_EXPORTER env var: ${E}`);let l=Ie("metrics",u);return a.map((E)=>{if("export"in E){let g=l(E);if(o!==void 0){let T=g.export.bind(g);g.export=(f,O)=>o()?O({code:qy.SUCCESS}):T(f,O)}return new y4s({exporter:g,exportIntervalMillis:n})}return E})}async function mr(){let e=se(r.OTEL_LOGS_EXPORTER),o=ae("logs"),n=r.OTEL_EXPORTER_OTLP_ENDPOINT;t(`[3P telemetry] getOtlpLogExporters: types=${_(e)}, protocol=${o}, endpoint=${xC(n??"")}`);let s=[],a;for(let u of e)if(u==="console")s.push(new eRi);else if(u==="otlp"){let l=Me("logs",o);switch(a=Ne("logs",o,l),o){case"grpc":{let{createGrpcExporter:E}=await import("