# HTTP with Owl Post

- `r = owl_post.get(url, params={...}, headers={...})`; `owl_post.post(url, json={...})`.
- `r.status_code`, `r.json()`, `r.text`, `r.headers` (lower-case names), `r.ok`, `r.raise_for_status()`.
- 2xx worked · 400 your request was bad · 404 nothing there · 429 slow down · 5xx the server broke.
- On 429, read `Retry-After`, wait (`owl_post.sleep`), retry - with a limit.
- GET asks; POST creates, with a JSON body.
