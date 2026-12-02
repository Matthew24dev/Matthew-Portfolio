#!/usr/bin/env python3
"""Hit /healthz on the portfolio and report status and latency.

Run: python3 ping.py [url]
"""
import sys
import time
import urllib.request

DEFAULT_URL = "https://matthew-portfolio-tdul.onrender.com"


def ping(base_url, timeout=60):
    url = base_url.rstrip("/") + "/healthz"
    start = time.perf_counter()
    try:
        with urllib.request.urlopen(url, timeout=timeout) as res:
            status, detail = res.status, ""
    except Exception as err:
        status, detail = 0, str(err)
    return status, detail, (time.perf_counter() - start) * 1000


if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_URL
    status, detail, ms = ping(target)
    if status == 0:
        print(f"ERR {detail} {ms:.0f}ms {target}")
    else:
        print(f"{status} {ms:.0f}ms {target}")
    sys.exit(0 if status == 200 else 1)