import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

/**
 * Hit /healthz on the portfolio and report status and latency.
 * Run: java Ping.java [url]   (Java 11+)
 */
public class Ping {
    static final String DEFAULT_URL = "https://matthew-portfolio-tdul.onrender.com";

    public static void main(String[] args) {
        String target = args.length > 0 ? args[0] : DEFAULT_URL;
        String url = target.replaceAll("/+$", "") + "/healthz";

        HttpClient client = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(60)).build();
        HttpRequest request = HttpRequest.newBuilder(URI.create(url))
                .timeout(Duration.ofSeconds(60)).GET().build();

        long start = System.nanoTime();
        try {
            HttpResponse<Void> res = client.send(request, HttpResponse.BodyHandlers.discarding());
            long ms = (System.nanoTime() - start) / 1_000_000;
            System.out.printf("%d %dms %s%n", res.statusCode(), ms, target);
            System.exit(res.statusCode() == 200 ? 0 : 1);
        } catch (Exception e) {
            long ms = (System.nanoTime() - start) / 1_000_000;
            System.out.printf("ERR %s %dms %s%n", e.getMessage(), ms, target);
            System.exit(1);
        }
    }
}