import json
from dataclasses import dataclass, asdict, fields
from typing import Optional


@dataclass
class Mark:
    judge: str
    champion: str
    score: int
    comment: Optional[str] = None


FIELDS = {f.name for f in fields(Mark)}


def load_marks(payload):
    return [Mark(**{key: value for key, value in entry.items() if key in FIELDS}) for entry in json.loads(payload)]


def dump_marks(marks):
    rows = []
    for mark in marks:
        row = asdict(mark)
        if row["comment"] is None:
            del row["comment"]
        rows.append(row)
    return json.dumps(rows, sort_keys=True, indent=2)
