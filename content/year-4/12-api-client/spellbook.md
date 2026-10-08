# API clients

- **Pagination:** ask page 1, keep the items, follow `next` until it's None.
- **Backoff:** on 5xx, wait 1, 2, 4... seconds between attempts (double each time), with a limit. On 429, wait `Retry-After` instead.
- After the last attempt, `raise_for_status()` so failures aren't silent.
- **A client class** keeps retries, waiting and caching in one place.
- **Cache with TTL:** store `(time, data)` by request; reuse while `now - time < ttl`. Hand out copies if callers might change them.
