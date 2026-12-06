import json


def score_of(payload, champion):
    for entry in json.loads(payload)["scores"]:
        if entry["champion"] == champion:
            return entry["score"]
    return None
