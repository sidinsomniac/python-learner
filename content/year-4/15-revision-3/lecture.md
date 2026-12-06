# Revision III: heaps, clients, linked lists and errors

Three mixed challenges on Lessons 8-11.

```checkpoint
q: "`heapq` pops which item first?"
options: ["The newest", "The smallest", "The largest"]
answer: 1
why: heapq is a min-heap. For largest first, push negative priorities.
```

```checkpoint
q: Why does a retry loop need a limit as well as a wait?
options: ["To save memory", "A service that never recovers would keep it retrying forever", "Because sleep() can only be called 3 times"]
answer: 1
why: Waiting helps with brief trouble; the limit makes sure a broken service can't trap your program.
```

```checkpoint
q: "In `raise ShelfError(...) from err`, where does the original error end up?"
options: ["It's lost", "In the new error's __cause__", "In the log automatically"]
answer: 1
why: from err stores the original as __cause__; logging it is still your job.
```

**Tip:** a loop that never ends usually forgot to change the thing its
condition checks - a counter, a pointer, or a page number.
