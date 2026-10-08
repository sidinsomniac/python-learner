import logging

log = logging.getLogger("scoreboard")


def valid(entry):
    judge, champion, score = entry.get("judge"), entry.get("champion"), entry.get("score")
    if not isinstance(judge, str) or not judge or not isinstance(champion, str) or not champion:
        return False
    return not isinstance(score, bool) and isinstance(score, int) and 0 <= score <= 10


class Scoreboard:
    def __init__(self, client):
        self.client = client
        self._marks = []
        self._seen = set()

    def load_task(self, task):
        before = len(self._marks)
        for entry in self.client.get_json(f"/tasks/{task}/marks"):
            if not valid(entry):
                log.warning("skipped invalid mark in task %s: %r", task, entry)
                continue
            key = (task, entry["judge"], entry["champion"])
            if key in self._seen:
                log.warning("skipped duplicate mark in task %s: %r", task, entry)
                continue
            self._seen.add(key)
            self._marks.append((entry["champion"], entry["score"]))
        return len(self._marks) - before

    def standings(self):
        totals = {}
        for champion, score in self._marks:
            totals[champion] = totals.get(champion, 0) + score
        return sorted(totals.items(), key=lambda pair: (-pair[1], pair[0]))
