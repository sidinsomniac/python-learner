import heapq


def merge_timelines(timelines):
    heap = [(line[0][0], i, 0, line[0][1]) for i, line in enumerate(timelines) if line]
    heapq.heapify(heap)
    merged = []
    while heap:
        minute, i, pos, event = heapq.heappop(heap)
        merged.append((minute, event))
        if pos + 1 < len(timelines[i]):
            nxt_minute, nxt_event = timelines[i][pos + 1]
            heapq.heappush(heap, (nxt_minute, i, pos + 1, nxt_event))
    return merged
