class Champion:
    def __init__(self, name, school):
        self.name = name
        self.school = school
        self.scores = []

    def add_score(self, points):
        self.scores.append(points)

    def total(self):
        return sum(self.scores)

    def best(self):
        if not self.scores:
            return None
        return max(self.scores)
