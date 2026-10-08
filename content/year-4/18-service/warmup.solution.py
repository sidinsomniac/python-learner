from dataclasses import dataclass


@dataclass(frozen=True)
class Mark:
    judge: str
    champion: str
    score: int


class MarkStore:
    def __init__(self):
        self._marks = []

    def add(self, mark):
        self._marks.append(mark)

    def marks_for(self, champion):
        return [m for m in self._marks if m.champion == champion]

    def totals(self):
        result = {}
        for m in self._marks:
            result[m.champion] = result.get(m.champion, 0) + m.score
        return result

    def judges(self):
        return sorted({m.judge for m in self._marks})
