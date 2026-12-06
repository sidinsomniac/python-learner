from collections import deque


def minutes_from(lake, start):
    rows, cols = len(lake), len(lake[0])
    minutes = {start: 0}
    queue = deque([start])
    while queue:
        r, c = queue.popleft()
        for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            if 0 <= nr < rows and 0 <= nc < cols and lake[nr][nc] != "#" and (nr, nc) not in minutes:
                minutes[(nr, nc)] = minutes[(r, c)] + 1
                queue.append((nr, nc))
    return minutes


def rescue(lake, limit):
    starts = [(r, c) for r, row in enumerate(lake) for c, ch in enumerate(row) if ch == "S"]
    if len(starts) != 1:
        raise ValueError("the lake needs exactly one S")
    minutes = minutes_from(lake, starts[0])
    found = []
    for (r, c), t in minutes.items():
        ch = lake[r][c]
        if ch.isupper() and ch != "S" and t <= limit:
            found.append((ch, t))
    return sorted(found, key=lambda pair: (pair[1], pair[0]))
