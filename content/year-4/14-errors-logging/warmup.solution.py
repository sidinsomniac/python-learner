class ScoreError(Exception):
    def __init__(self, champion, score):
        super().__init__(f"invalid score {score!r} for {champion}")
        self.champion = champion
        self.score = score


def check_score(champion, score):
    if isinstance(score, bool) or not isinstance(score, int) or not 0 <= score <= 10:
        raise ScoreError(champion, score)
    return score
