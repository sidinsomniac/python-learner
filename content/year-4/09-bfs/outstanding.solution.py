from collections import deque


def minutes_to_cover(grid):
    rows, cols = len(grid), len(grid[0]) if grid else 0
    queue = deque()
    covered = set()
    open_squares = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "C":
                queue.append((r, c, 0))
                covered.add((r, c))
            elif grid[r][c] == ".":
                open_squares += 1
    minutes = 0
    reached = 0
    while queue:
        r, c, t = queue.popleft()
        for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == "." and (nr, nc) not in covered:
                covered.add((nr, nc))
                reached += 1
                minutes = t + 1
                queue.append((nr, nc, t + 1))
    return minutes if reached == open_squares else -1
