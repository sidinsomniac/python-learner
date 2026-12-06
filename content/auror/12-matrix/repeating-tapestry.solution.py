def is_woven(grid):
    for r in range(1, len(grid)):
        for c in range(1, len(grid[0])):
            if grid[r][c] != grid[r - 1][c - 1]:
                return False
    return True
