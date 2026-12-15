namespace Vexora.SDK;
public sealed class VexoraClient(HttpClient http) {
 public async Task<bool> IsHealthyAsync(CancellationToken token=default) { using var r=await http.GetAsync("/health",token); return r.IsSuccessStatusCode; }
}
