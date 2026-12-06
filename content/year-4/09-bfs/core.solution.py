from collections import deque


def shortest_route(routes, start, goal):
    came_from = {start: None}
    queue = deque([start])
    while queue:
        tower = queue.popleft()
        if tower == goal:
            break
        for nxt in routes.get(tower, []):
            if nxt not in came_from:
                came_from[nxt] = tower
                queue.append(nxt)
    if goal not in came_from:
        return None
    route = []
    step = goal
    while step is not None:
        route.append(step)
        step = came_from[step]
    return route[::-1]


def extra_hops(routes, start, goal, taken):
    best = shortest_route(routes, start, goal)
    if best is None:
        raise ValueError(f"no route from {start} to {goal}")
    return (len(taken) - 1) - (len(best) - 1)
