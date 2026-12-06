# Hashing patterns

- Keys must be **hashable**: strings, numbers, tuples. Not lists, dicts or sets. Combine fields into a key with a tuple.
- **Two-way map:** to check a consistent pairing, keep a dict each way.
- **Group by key:** `defaultdict(list)` then `groups[key].append(item)`. Pick a key that's equal for everything that belongs together (e.g. sorted letters).
- **Sliding set:** only the last `k` items in a set; add the new, discard `items[i - k]`. O(n) time, O(k) memory.
