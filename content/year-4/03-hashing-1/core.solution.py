def first_double(log, k):
    last_seen = {}
    for j, mark in enumerate(log):
        if mark in last_seen and j - last_seen[mark] <= k:
            return (last_seen[mark], j)
        last_seen[mark] = j
    return None
