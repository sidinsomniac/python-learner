import heapq


class Leaderboard:
    def __init__(self, k):
        self.k = k
        self.best = []

    def add(self, score):
        heapq.heappush(self.best, score)
        if len(self.best) > self.k:
            heapq.heappop(self.best)
        if len(self.best) < self.k:
            return None
        return self.best[0]
