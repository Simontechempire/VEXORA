module VexoraLatency
using Statistics
export latency_summary
function latency_summary(samples::AbstractVector{<:Real})
 isempty(samples)&&throw(ArgumentError("samples cannot be empty"))
 v=Float64.(samples)
 return (count=length(v),mean_ms=mean(v),median_ms=median(v),p95_ms=quantile(v,0.95))
end
end
