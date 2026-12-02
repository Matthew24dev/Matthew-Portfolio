/* Hit /healthz on the portfolio and report status and latency.
 * Build: gcc ping.c -o ping -lcurl
 * Run:   ./ping [url]
 */
#include <stdio.h>
#include <string.h>
#include <curl/curl.h>

#define DEFAULT_URL "https://matthew-portfolio-tdul.onrender.com"

static size_t discard(void *ptr, size_t size, size_t n, void *userdata) {
    (void)ptr;
    (void)userdata;
    return size * n;
}

int main(int argc, char **argv) {
    const char *target = argc > 1 ? argv[1] : DEFAULT_URL;
    size_t len = strlen(target);
    while (len > 0 && target[len - 1] == '/') len--;

    char url[1024];
    snprintf(url, sizeof url, "%.*s/healthz", (int)len, target);

    CURL *curl = curl_easy_init();
    if (!curl) {
        fprintf(stderr, "curl init failed\n");
        return 1;
    }
    curl_easy_setopt(curl, CURLOPT_URL, url);
    curl_easy_setopt(curl, CURLOPT_TIMEOUT, 60L);
    curl_easy_setopt(curl, CURLOPT_WRITEFUNCTION, discard);

    CURLcode rc = curl_easy_perform(curl);
    long status = 0;
    double secs = 0;
    curl_easy_getinfo(curl, CURLINFO_RESPONSE_CODE, &status);
    curl_easy_getinfo(curl, CURLINFO_TOTAL_TIME, &secs);
    curl_easy_cleanup(curl);

    if (rc != CURLE_OK) {
        printf("ERR %s %.0fms %s\n", curl_easy_strerror(rc), secs * 1000, target);
        return 1;
    }
    printf("%ld %.0fms %s\n", status, secs * 1000, target);
    return status == 200 ? 0 : 1;
}