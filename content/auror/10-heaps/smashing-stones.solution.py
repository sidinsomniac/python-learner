import heapq


def last_stone(weights):
    heap = [-w for w in weights]
    heapq.heapify(heap)
    while len(heap) > 1:
        heavier = -heapq.heappop(heap)
        lighter = -heapq.heappop(heap)
        if heavier != lighter:
            heapq.heappush(heap, lighter - heavier)
    return -heap[0] if heap else 0
