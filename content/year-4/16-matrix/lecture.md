# Lesson 12: Matrix Patterns

A **matrix** (a grid) is a list of rows; each row is a list. `grid[r][c]` is
row `r`, column `c`:

```python
grid = [[1, 2, 3],
        [4, 5, 6]]
rows, cols = len(grid), len(grid[0])
print(rows, cols, grid[1][2])
```

Matrix interview problems are mostly about **which index moves where**.

## Reading a column, building a new grid

```python
grid = [[1, 2, 3],
        [4, 5, 6]]
middle_column = [row[1] for row in grid]
doubled = [[x * 2 for x in row] for row in grid]
print(middle_column, doubled)
```

Remember the Year 1 trap: `[[0] * 3] * 2` makes **one** row twice. Build each
row separately with a comprehension.

## Flipping

Reversing the order of the rows flips a grid upside down; reversing each row
mirrors it left to right:

```python
grid = [[1, 2],
        [3, 4]]
print(grid[::-1])
print([row[::-1] for row in grid])
```

```checkpoint
q: "`[[1, 2], [3, 4]][::-1]` gives..."
options: ["[[2, 1], [4, 3]]", "[[3, 4], [1, 2]]", "[[4, 3], [2, 1]]"]
answer: 1
why: Slicing the outer list reverses the order of the rows; each row stays as it was.
```

## Swapping across the diagonal

In a **square** grid, the squares `(r, c)` and `(c, r)` mirror each other
across the top-left-to-bottom-right diagonal. Swapping each pair once (only
for `c > r`, or you'd swap them back) mirrors the grid **in place**:

```python
square = [[1, 2, 3],
          [4, 5, 6],
          [7, 8, 9]]
n = len(square)
for r in range(n):
    for c in range(r + 1, n):
        square[r][c], square[c][r] = square[c][r], square[r][c]
print(square)
```

Combine a diagonal swap with a flip and you can turn a grid a quarter-turn,
without a second grid. Work out which flip gives which direction on paper:
draw a 3 × 3 grid and follow the `1`.

## Layers, and boundaries that shrink

Many "walk around the outside" problems keep four boundaries - `top`,
`bottom`, `left`, `right` - and move them inwards after each side is done:

```python
grid = [[1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12]]
top, bottom = 0, len(grid) - 1
left, right = 0, len(grid[0]) - 1
print("top row:", grid[top][left:right + 1])
print("right column:", [grid[r][right] for r in range(top + 1, bottom + 1)])
```

```checkpoint
q: "When walking a grid's outer layer, why does the right column start at `top + 1`?"
options: ["Row 0 is always empty", "The top-right corner was already taken by the top row", "Columns start at 1"]
answer: 1
why: Each corner belongs to exactly one side. Starting one row lower avoids visiting the top-right square twice.
```
