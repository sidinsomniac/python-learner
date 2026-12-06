# Revision II: JSON, stacks, HTTP and BFS

Three mixed challenges on Lessons 4-7.

```checkpoint
q: "`json.loads('{\"ok\": true}')['ok']` is..."
options: ["the string 'true'", "True", "1"]
answer: 1
why: JSON's true becomes Python's True.
```

```checkpoint
q: A request comes back 404. Should a polite client retry it?
options: ["Yes, after Retry-After seconds", "No - nothing is at that address, and waiting won't change that", "Yes, up to 3 times"]
answer: 1
why: Retry server trouble (5xx) and rate limits (429). A 404 is an answer, not a failure to retry.
```

```checkpoint
q: Which structure gives breadth-first order?
options: ["A stack (last in, first out)", "A queue (first in, first out)", "A set"]
answer: 1
why: A queue processes places in the order they were found, ring by ring. A stack dives deep first.
```

**Tip:** a search that never ends almost always means a missing "seen" set:
something is being explored again and again.
