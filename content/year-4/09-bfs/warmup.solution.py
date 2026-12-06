from collections import deque


def can_reach(routes, start, goal):
    seen = {start}
    queue = deque([start])
    while queue:
        tower = queue.popleft()
        if tower == goal:
            return True
        for nxt in routes.get(tower, []):
            if nxt not in seen:
                seen.add(nxt)
                queue.append(nxt)
    return False
