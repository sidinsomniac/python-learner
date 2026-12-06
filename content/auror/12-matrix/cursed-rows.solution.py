def spread_curse(grid):
    cursed_rows = set()
    cursed_cols = set()
    for r, row in enumerate(grid):
        for c, value in enumerate(row):
            if value == 0:
                cursed_rows.add(r)
                cursed_cols.add(c)
    for r, row in enumerate(grid):
        row[:] = [0 if r in cursed_rows or c in cursed_cols else value for c, value in enumerate(row)]
