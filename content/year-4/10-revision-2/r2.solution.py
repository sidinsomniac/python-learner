from collections import deque


def hops_to(routes, start, goal):
    seen = {start}
    queue = deque([(start, 0)])
    while queue:
        tower, hops = queue.popleft()
        if tower == goal:
            return hops
        for nxt in routes.get(tower, []):
            if nxt not in seen:
                seen.add(nxt)
                queue.append((nxt, hops + 1))
    return -1
