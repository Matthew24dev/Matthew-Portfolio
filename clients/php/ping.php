<?php
// Hit /healthz on the portfolio and report status and latency.
// Run: php ping.php [url]   (needs the curl extension)
$target = $argv[1] ?? 'https://matthew-portfolio-tdul.onrender.com';
$url = rtrim($target, '/') . '/healthz';

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 60,
]);
curl_exec($ch);

$error  = curl_error($ch);
$status = curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
$ms     = round(curl_getinfo($ch, CURLINFO_TOTAL_TIME) * 1000);

if ($error !== '') {
    echo "ERR {$error} {$ms}ms {$target}\n";
    exit(1);
}

echo "{$status} {$ms}ms {$target}\n";
exit($status === 200 ? 0 : 1);