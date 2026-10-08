# Lesson 7: Queues and Breadth-First Search

## Queues: `collections.deque`

A **queue** is first in, first out. A list is a poor queue, because `pop(0)`
moves every remaining item along. `collections.deque` (a "deck") adds and
removes at **both** ends in O(1):

```python
from collections import deque

window = deque(["Hedwig", "Errol"])
window.append("Pig")          # joins at the back
print(window.popleft())       # leaves from the front
print(window)
```

## Breadth-first search

To explore a map of connections, start at one place and visit everything
**one step away**, then everything two steps away, and so on. A queue keeps
that order: whatever was discovered first is explored first.

A map (a **graph**) is often stored as a dict from each place to the places it
connects to:

```python
from collections import deque

towers = {
    "Hogwarts": ["Hogsmeade", "Forest"],
    "Hogsmeade": ["Leeds"],
    "Forest": ["Hogsmeade"],
    "Leeds": ["London"],
}

def visit_order(graph, start):
    seen = {start}
    queue = deque([start])
    order = []
    while queue:
        place = queue.popleft()
        order.append(place)
        for nxt in graph.get(place, []):
            if nxt not in seen:
                seen.add(nxt)
                queue.append(nxt)
    return order

print(visit_order(towers, "Hogwarts"))
```

The `seen` set matters: Hogsmeade is reachable twice, and without it, it
would be queued twice. In a map with a loop, you'd go round forever.

```checkpoint
q: "Why mark a place as seen when it's **added** to the queue, not when it's taken out?"
options: ["It's faster to type", "So it can't be added to the queue twice while it's waiting", "It makes no difference"]
answer: 1
why: If you only mark it when you take it out, two neighbours can both queue it before it's processed.
```

## Shortest paths in steps

Because BFS explores in rings, the **first** time it reaches a place is by the
fewest steps. Record each place's distance as you discover it:

```python
from collections import deque

def steps_from(graph, start):
    distance = {start: 0}
    queue = deque([start])
    while queue:
        place = queue.popleft()
        for nxt in graph.get(place, []):
            if nxt not in distance:
                distance[nxt] = distance[place] + 1
                queue.append(nxt)
    return distance

print(steps_from({"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}, "A"))
```

The `distance` dict doubles as the visited set. To recover the route itself,
remember where each place was reached **from**, then walk back from the goal.

## BFS on a grid

A grid is a graph too: each square's neighbours are the squares up, down,
left and right, inside the edges and not walls.

```python
grid = ["..#",
        "...",
        "#.."]

def neighbours(r, c):
    for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
        nr, nc = r + dr, c + dc
        if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]) and grid[nr][nc] != "#":
            yield nr, nc

print(list(neighbours(1, 1)))
```

(`yield` hands back one value at a time - think of it as a quick way to
produce a sequence here; you'll meet it properly later.)

## Many starting points at once

If something spreads from **several** places at the same time, put all of
them in the queue at the start, each at distance 0. BFS then grows every
region together, ring by ring. It's still one pass.

```checkpoint
q: "Fire starts in 3 squares at once. How should BFS begin?"
options: ["Run BFS 3 times and take the minimum for each square", "Put all 3 squares in the queue at distance 0, then run BFS once", "Start from the middle square"]
answer: 1
why: A multi-source BFS spreads from every start together, so each square gets its distance to the nearest start in one run.
```
