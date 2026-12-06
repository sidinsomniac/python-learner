import json


def whole_number(value):
    if isinstance(value, bool):
        return None
    if isinstance(value, int):
        return value
    if isinstance(value, str) and value.isdigit():
        return int(value)
    return None


def check_scoreboard(payload):
    data = json.loads(payload)
    if not isinstance(data, dict) or not isinstance(data.get("entries"), list):
        raise ValueError("a scoreboard needs an entries list")
    scores = {}
    problems = []
    bad_clients = set()
    for number, entry in enumerate(data["entries"], start=1):
        problem = None
        if not entry.get("champion"):
            problem = "no champion"
        elif entry.get("score") is None:
            problem = "no score"
        elif whole_number(entry["score"]) is None:
            problem = "score is not a number"
        if problem:
            problems.append(f"entry {number}: {problem}")
            if entry.get("client"):
                bad_clients.add(entry["client"])
        else:
            scores[entry["champion"]] = whole_number(entry["score"])
    return {"scores": scores, "problems": problems, "bad_clients": sorted(bad_clients)}
