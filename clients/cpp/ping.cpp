// Hit /healthz on the portfolio and report status and latency.
// Build: g++ -std=c++17 ping.cpp -o ping -lcurl
// Run:   ./ping [url]
#include <curl/curl.h>

#include <iostream>
#include <string>

static const std::string DEFAULT_URL = "https://matthew-portfolio-tdul.onrender.com";

static size_t discard(void*, size_t size, size_t n, void*) { return size * n; }

int main(int argc, char** argv) {
    std::string target = argc > 1 ? argv[1] : DEFAULT_URL;
    while (!target.empty() && target.back() == '/') target.pop_back();
    const std::string url = target + "/healthz";

    CURL* curl = curl_easy_init();
    if (!curl) {
        std::cerr << "curl init failed\n";
        return 1;
    }
    curl_easy_setopt(curl, CURLOPT_URL, url.c_str());
    curl_easy_setopt(curl, CURLOPT_TIMEOUT, 60L);
    curl_easy_setopt(curl, CURLOPT_WRITEFUNCTION, discard);

    CURLcode rc = curl_easy_perform(curl);
    long status = 0;
    double secs = 0;
    curl_easy_getinfo(curl, CURLINFO_RESPONSE_CODE, &status);
    curl_easy_getinfo(curl, CURLINFO_TOTAL_TIME, &secs);
    curl_easy_cleanup(curl);

    const long ms = static_cast<long>(secs * 1000);
    if (rc != CURLE_OK) {
        std::cout << "ERR " << curl_easy_strerror(rc) << ' ' << ms << "ms " << target << '\n';
        return 1;
    }
    std::cout << status << ' ' << ms << "ms " << target << '\n';
    return status == 200 ? 0 : 1;
}