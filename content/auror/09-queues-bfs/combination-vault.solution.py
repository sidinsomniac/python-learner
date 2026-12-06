from collections import deque


def neighbours(combo):
    found = []
    for i, ch in enumerate(combo):
        for step in (1, -1):
            found.append(combo[:i] + str((int(ch) + step) % 10) + combo[i + 1:])
    return found


def fewest_turns(target, jinxed):
    seen = set(jinxed)
    if "0000" in seen:
        return -1
    seen.add("0000")
    queue = deque([("0000", 0)])
    while queue:
        combo, moves = queue.popleft()
        if combo == target:
            return moves
        for nxt in neighbours(combo):
            if nxt not in seen:
                seen.add(nxt)
                queue.append((nxt, moves + 1))
    return -1
