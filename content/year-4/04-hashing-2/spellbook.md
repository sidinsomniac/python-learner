# Counting

- `Counter(items)`: counts in one pass; missing items are 0. `.most_common(n)` for the biggest.
- `most_common` breaks ties by first appearance. For "ties alphabetically", sort: `sorted(c.items(), key=lambda p: (-p[1], p[0]))`.
- `x in a_set` is O(1). A number starts a run of neighbours when `n - 1 not in the_set`.
