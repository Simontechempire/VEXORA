package ai.vexora.sdk;
import java.net.URI;import java.net.http.*;import java.time.Duration;
public final class VexoraClient {
 private final HttpClient http=HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build();private final URI base;
 public VexoraClient(URI base){this.base=base;}
 public boolean isHealthy()throws Exception{var q=HttpRequest.newBuilder(base.resolve("/health")).timeout(Duration.ofSeconds(10)).GET().build();return http.send(q,HttpResponse.BodyHandlers.ofString()).statusCode()==200;}
}
