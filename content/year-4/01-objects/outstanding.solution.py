class Champion:
    def __init__(self, name, school, scores=None, **extra):
        self.name = name
        self.school = school
        self.scores = list(scores) if scores else []
        self.extra = extra

    def __repr__(self):
        fields = "".join(f", {key}={value!r}" for key, value in sorted(self.extra.items()))
        return f"Champion({self.name!r}, {self.school!r}, total={sum(self.scores)}{fields})"

    def __eq__(self, other):
        if not isinstance(other, Champion):
            return NotImplemented
        return self.name == other.name and self.school == other.school


def from_feed(records):
    champions = []
    for record in records:
        rest = {key: value for key, value in record.items() if key not in ("name", "school", "scores")}
        champions.append(Champion(record["name"], record["school"], record.get("scores"), **rest))
    return champions
