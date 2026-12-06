from dataclasses import dataclass, field


@dataclass
class Judge:
    name: str
    marks: list = field(default_factory=list)

    def give(self, champion, score):
        self.marks.append((champion, score))

    def marks_for(self, champion):
        return [score for who, score in self.marks if who == champion]
