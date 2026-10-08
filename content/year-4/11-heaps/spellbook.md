# Heaps

- `heapq` is a **min**-heap in a list: `heappush`, `heappop` (O(log n)), smallest at `[0]`, `heapify(list)` in O(n).
- Push tuples to set priority: `(priority, tiebreak, item)`. For biggest first, push `-priority`.
- `heapq.nsmallest(k, items, key=...)` / `nlargest`.
- **Top k as a stream:** a min-heap of size k; push, and pop when it grows past k. The top is the k-th largest.
- **Merge sorted lists:** heap of each list's front item (with which list and position); pop, then push that list's next.
