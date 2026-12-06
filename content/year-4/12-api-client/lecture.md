# Lesson 9: Building an API Client

Real services split long results into **pages**, fail now and then, and
don't like being asked the same thing twice. Rather than handle that in every
function, wrap it in a **client class**.

## Following the pages

A paged service answers with one page of results plus a pointer to the next:

```python
import owl_post

r = owl_post.get("/owls", params={"page": 1})
print(r.json())
```

Keep asking until there's no next page:

```python
import owl_post

def every_owl():
    owls = []
    page = 1
    while page is not None:
        body = owl_post.get("/owls", params={"page": page}).json()
        owls.extend(body["owls"])
        page = body["next"]
    return owls

print(every_owl())
```

```checkpoint
q: What stops the pagination loop above?
options: ["A page with no owls on it", "The service saying there's no next page (next is None)", "A fixed number of pages"]
answer: 1
why: The loop follows `next` until the service says there isn't one. Trusting the service's own pointer is safer than guessing a page count.
```

## Retries with exponential backoff

When a server is struggling (5xx), hammering it makes things worse. Wait
before each retry, and wait **longer each time**: 1 second, then 2, then 4.
That's **exponential backoff**:

```python
import owl_post

delay = 1
for attempt in range(1, 5):
    r = owl_post.get("/flaky")
    print("attempt", attempt, "->", r.status_code, "at", owl_post.now())
    if r.ok:
        break
    owl_post.sleep(delay)
    delay *= 2
```

A `429` is different: the server *tells* you how long to wait
(`Retry-After`), so use that instead of your own guess.

## A client class

Putting this in a class means one place for the rules, and simple calls
everywhere else:

```python
import owl_post

class OwlFetcher:
    def __init__(self, attempts=3):
        self.attempts = attempts
        self.requests_made = 0

    def fetch(self, path):
        for _ in range(self.attempts):
            self.requests_made += 1
            r = owl_post.get(path)
            if r.ok:
                return r.json()
            owl_post.sleep(1)
        r.raise_for_status()

fetcher = OwlFetcher()
print(fetcher.fetch("/flaky"), fetcher.requests_made)
```

## Caching, with a time-to-live

If you asked for the same thing a moment ago, the answer is probably still
right. A **cache** remembers responses by their request; a **time-to-live
(TTL)** says how long a remembered answer may be reused before asking again.

```python
import owl_post

cache = {}                       # path -> (time stored, data)

def cached_get(path, ttl):
    now = owl_post.now()
    if path in cache and now - cache[path][0] < ttl:
        return cache[path][1]
    data = owl_post.get(path).json()
    cache[path] = (now, data)
    return data

cached_get("/flaky", 10)
owl_post.sleep(5)
cached_get("/flaky", 10)          # served from the cache
```

```checkpoint
q: A cached answer is 12 seconds old and the TTL is 10 seconds. What happens?
options: ["It's served from the cache", "The client asks the service again and stores the fresh answer", "The cache raises an error"]
answer: 1
why: Past its time-to-live, a cached answer may be stale, so the client fetches a fresh one.
```

One trap: if you hand out the cached object itself, a caller who changes it
changes the cache. Hand out a **copy** (`copy.deepcopy`) when that matters.
