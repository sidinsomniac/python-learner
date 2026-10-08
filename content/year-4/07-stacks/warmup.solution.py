class Scoreboard:
    def __init__(self):
        self._levels = []

    def push(self, score):
        lowest = min(score, self._levels[-1][1]) if self._levels else score
        self._levels.append((score, lowest))

    def _top_level(self):
        if not self._levels:
            raise IndexError("empty scoreboard")
        return self._levels[-1]

    def pop(self):
        level = self._top_level()
        self._levels.pop()
        return level[0]

    def top(self):
        return self._top_level()[0]

    def lowest(self):
        return self._top_level()[1]
