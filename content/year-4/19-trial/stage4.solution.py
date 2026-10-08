import heapq
from collections import deque
import owl_post


def steps_from_cup(maze):
    rows, cols = len(maze), len(maze[0])
    cup = next((r, c) for r in range(rows) for c in range(cols) if maze[r][c] == "C")
    steps = {cup: 0}
    queue = deque([cup])
    while queue:
        r, c = queue.popleft()
        for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            if 0 <= nr < rows and 0 <= nc < cols and maze[nr][nc] != "#" and (nr, nc) not in steps:
                steps[(nr, nc)] = steps[(r, c)] + 1
                queue.append((nr, nc))
    return steps


def cup_report(maze, entrances):
    steps = steps_from_cup(maze)
    heap = []
    stuck = []
    for champion, where in entrances.items():
        if where in steps:
            heapq.heappush(heap, (steps[where], champion))
        else:
            stuck.append(champion)
    lines = []
    rank = 1
    while heap:
        count, champion = heapq.heappop(heap)
        lines.append(f"{rank}. {champion} - {count} steps")
        rank += 1
    lines.extend(f"{champion} - no way through" for champion in sorted(stuck))
    cup = owl_post.get("/cup").json()
    if cup.get("type") == "portkey":
        lines.append(f"DANGER: the Cup is a Portkey to {cup['destination']}. Nobody touches it.")
    else:
        lines.append("The Cup is safe.")
    return lines
