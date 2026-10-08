# Queues and BFS

- `deque`: `append` at the back, `popleft()` from the front, both O(1). Never `list.pop(0)` in a loop.
- **BFS:** queue the start; mark places seen **when you add them**; pop from the front, queue unseen neighbours.
- The first time BFS reaches a place is by the fewest steps. `distance[nxt] = distance[place] + 1` (it doubles as the seen set). To get the route, store `came_from` and walk back.
- **Grids:** neighbours are up/down/left/right, inside the edges, not walls.
- **Multi-source:** start with every source in the queue at distance 0.
