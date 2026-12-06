def transpose(grid):
    return [[row[c] for row in grid] for c in range(len(grid[0]))]
