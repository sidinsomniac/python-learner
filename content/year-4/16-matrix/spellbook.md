# Matrix patterns

- `grid[r][c]`: row, then column. `rows = len(grid)`, `cols = len(grid[0])`.
- Build new grids with comprehensions, never `[[0] * n] * m`.
- `grid[::-1]` flips upside down; `[row[::-1] for row in grid]` mirrors left-right.
- In place on a square: swap `(r, c)` with `(c, r)` for `c > r` (the diagonal), then a flip turns a quarter.
- Spiral / layers: four boundaries (`top`, `bottom`, `left`, `right`) that shrink after each side; mind the corners and single rows or columns.
