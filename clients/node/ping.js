#!/usr/bin/env node
// Hit /healthz on the portfolio and report status and latency.
// Run: node ping.js [url]   (Node 18+)
const target = process.argv[2] || 'https://matthew-portfolio-tdul.onrender.com';

async function ping(base) {
  const url = base.replace(/\/+$/, '') + '/healthz';
  const start = performance.now();
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(60000) });
    return { status: res.status, ms: performance.now() - start };
  } catch (err) {
    return { status: 0, error: err.message, ms: performance.now() - start };
  }
}

ping(target).then(({ status, error, ms }) => {
  console.log(status
    ? `${status} ${ms.toFixed(0)}ms ${target}`
    : `ERR ${error} ${ms.toFixed(0)}ms ${target}`);
  process.exit(status === 200 ? 0 : 1);
});