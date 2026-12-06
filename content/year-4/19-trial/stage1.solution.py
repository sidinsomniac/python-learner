from collections import deque


def replay(events):
    totals = {}
    applied = []
    held = deque()

    def apply(champion, points):
        totals[champion] = totals.get(champion, 0) + points
        applied.append((champion, points))

    for event in events:
        kind = event["type"]
        if kind == "score":
            apply(event["champion"], event["points"])
        elif kind == "hold":
            held.append((event["champion"], event["points"]))
        elif kind == "retract":
            if applied:
                champion, points = applied.pop()
                totals[champion] -= points
        elif kind == "release":
            if held:
                apply(*held.popleft())
        else:
            raise ValueError(f"unknown event: {kind}")
    return totals
