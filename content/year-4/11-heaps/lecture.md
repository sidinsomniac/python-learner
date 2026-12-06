# Lesson 8: Heaps and Priority Queues

Sorting puts *everything* in order: O(n log n). Often you only need **the
smallest** thing, again and again, or **the best k**. A **heap** keeps the
smallest item on top, and adding or removing costs only O(log n).

## `heapq`: a min-heap inside a list

```python
import heapq

times = []
for t in [52, 47, 61, 45]:
    heapq.heappush(times, t)
print(times[0])                 # the smallest is always at index 0
print(heapq.heappop(times))     # take it off
print(heapq.heappop(times))
```

The list isn't fully sorted (look at `times` if you're curious), only
arranged so the smallest is at `[0]`. That's what makes it cheap.

- `heapq.heappush(h, x)` adds, O(log n).
- `heapq.heappop(h)` removes and returns the smallest, O(log n).
- `heapq.heapify(items)` turns a list into a heap in place, O(n).

```checkpoint
q: "After pushing 52, 47, 61 and 45, what is `times[0]`?"
options: ["52", "45", "61"]
answer: 1
why: A min-heap keeps its smallest item at index 0.
```

## Tuples as priorities

Push tuples and the heap compares them field by field: the first field is
the priority, the next breaks ties:

```python
import heapq

queue = []
heapq.heappush(queue, (2, "feed the hippogriff"))
heapq.heappush(queue, (1, "polish the Cup"))
heapq.heappush(queue, (2, "check the hedges"))
while queue:
    print(heapq.heappop(queue))
```

Python has only a **min**-heap. For "biggest first", push the negative
priority: `(-score, name)`.

## The best few: `nsmallest` and `nlargest`

```python
import heapq

brooms = [("Firebolt", 41), ("Nimbus", 47), ("Comet", 58), ("Cleansweep", 55)]
print(heapq.nsmallest(2, brooms, key=lambda b: b[1]))
print(heapq.nlargest(1, brooms, key=lambda b: b[1]))
```

## Keeping only the top k

To track the k largest scores as they stream in, keep a **min-heap of size
k**. Its smallest item is the k-th largest overall. A new score only gets in
if it beats that:

```python
import heapq

best = []
for score in [5, 1, 9, 3, 7]:
    heapq.heappush(best, score)
    if len(best) > 3:
        heapq.heappop(best)        # drop the smallest of the four
print(sorted(best), "-> the 3rd largest is", best[0])
```

Each step is O(log k), so n scores cost O(n log k), far less than re-sorting
every time.

```checkpoint
q: "To keep the k LARGEST scores, which heap do you keep?"
options: ["A max-heap of every score", "A min-heap of size k, so the smallest of the best is on top, ready to be replaced", "A sorted list, re-sorted after every score"]
answer: 1
why: The min-heap's top is the weakest of the k best, so it's exactly the one a new, better score should push out.
```

## Merging sorted lists

Given several lists that are each already sorted, a heap can merge them by
always taking the smallest **front** item: push each list's first item,
then whenever you pop one, push the next item from the same list.
