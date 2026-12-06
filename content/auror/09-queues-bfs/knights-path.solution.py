from collections import deque

JUMPS = [(1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2)]


def knight_moves(n, start, goal):
    seen = {start}
    queue = deque([(start, 0)])
    while queue:
        (r, c), moves = queue.popleft()
        if (r, c) == goal:
            return moves
        for dr, dc in JUMPS:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in seen:
                seen.add((nr, nc))
                queue.append(((nr, nc), moves + 1))
    return -1
