-- Store ping results and report uptime. Written for SQLite.
-- Run: sqlite3 uptime.db < uptime.sql
-- The INSERT is sample data, so running the file twice adds the samples twice.

CREATE TABLE IF NOT EXISTS pings (
    id         INTEGER PRIMARY KEY,
    checked_at TEXT    NOT NULL DEFAULT (datetime('now')),
    status     INTEGER NOT NULL,  -- HTTP status, 0 if the request failed
    ms         INTEGER NOT NULL
);

INSERT INTO pings (checked_at, status, ms) VALUES
    (datetime('now', '-50 minutes'), 200,   140),
    (datetime('now', '-40 minutes'), 200,   132),
    (datetime('now', '-30 minutes'),   0, 60000),
    (datetime('now', '-20 minutes'), 200,  4800),
    (datetime('now', '-10 minutes'), 200,   128);

-- uptime and average latency over the last 24 hours
SELECT
    COUNT(*)                                        AS checks,
    ROUND(100.0 * SUM(status = 200) / COUNT(*), 2)  AS uptime_pct,
    ROUND(AVG(CASE WHEN status = 200 THEN ms END))  AS avg_ms_ok
FROM pings
WHERE checked_at >= datetime('now', '-1 day');

-- failed checks, newest first
SELECT checked_at, status, ms
FROM pings
WHERE status <> 200
ORDER BY checked_at DESC;

-- hour by hour
SELECT
    strftime('%Y-%m-%d %H:00', checked_at) AS hour,
    COUNT(*)                               AS checks,
    SUM(status = 200)                      AS ok
FROM pings
GROUP BY hour
ORDER BY hour DESC;