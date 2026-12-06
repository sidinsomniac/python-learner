# Lesson 6: HTTP with Owl Post

Every API you'll call speaks **HTTP**: a client sends a **request** and gets
back a **response**. In the browser game, the Ministry's **Owl Post** service
plays the server. It behaves like a real one, but always the same way, so
your spells can be graded. In real code you'd use `requests` or `httpx`; the
shapes are the same.

## A request, and its response

```python
import owl_post

response = owl_post.get("/champions/cedric")
print(response.status_code)
print(response.json())
print(response.json()["points"])
```

- `owl_post.get(url)` sends a **GET**: "please give me this".
- `.status_code` says how it went; `.json()` turns the body into Python data.
- The URL can be a path, or the full `https://owlpost.ministry/champions/cedric`.

## Status codes

| Code | Meaning | Whose fault? |
|---|---|---|
| `200` OK, `201` Created | it worked | nobody's |
| `400` Bad Request | your request was malformed | yours |
| `404` Not Found | there's nothing at that address | usually yours |
| `429` Too Many Requests | slow down | yours (or so they say) |
| `500` Internal Server Error | the server broke | theirs |

```python
import owl_post

for path in ["/champions/krum", "/champions/harry"]:
    r = owl_post.get(path)
    if r.status_code == 200:
        print(r.json()["school"])
    elif r.status_code == 404:
        print("no such champion:", path)
```

`response.ok` is `True` for anything below 400, and
`response.raise_for_status()` raises `owl_post.OwlPostError` for 4xx and 5xx,
handy when any failure should stop you.

```checkpoint
q: "A request comes back 500. What's the most sensible reaction?"
options: ["Fix your request - you sent something wrong", "The server failed; retrying later may work", "Treat it as 'not found'"]
answer: 1
why: 5xx codes are server-side failures. Your request might be fine, so a later retry can succeed.
```

## Query parameters and headers

**Query parameters** go after `?` in the URL; pass them as a dict.
**Headers** carry information *about* the request, like who's asking:

```python
import owl_post

r = owl_post.get("/scores", params={"task": 1}, headers={"X-School": "Hogwarts"})
print(r.status_code, r.json())
```

Response headers come back in `r.headers`, with lower-case names.

## Sending data: POST with a JSON body

**POST** means "please create this". The data goes in the body as JSON:

```python
import owl_post

r = owl_post.post("/marks", json={"champion": "Cedric", "score": 7})
print(r.status_code, r.json())
```

## 429 and `Retry-After`

A `429` usually comes with a `Retry-After` header: how many seconds to wait
before asking again. A polite client waits that long and retries, up to a
limit. In the browser, `owl_post.sleep(seconds)` waits on the **owl clock**,
instantly, so tests stay fast:

```python
import owl_post

r = owl_post.get("/busy")
if r.status_code == 429:
    wait = int(r.headers["retry-after"])
    print("told to wait", wait)
    owl_post.sleep(wait)
    r = owl_post.get("/busy")
print(r.status_code, r.json(), "at", owl_post.now())
```

```checkpoint
q: "Why limit the number of retries?"
options: ["The owl clock runs out", "A service that never recovers would otherwise keep you retrying forever", "HTTP only allows 3 requests"]
answer: 1
why: Retries help with brief trouble. With no limit, a broken service turns your program into an endless loop.
```
