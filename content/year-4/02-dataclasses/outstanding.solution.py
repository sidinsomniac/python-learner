from dataclasses import dataclass


@dataclass(frozen=True, order=True)
class Mark:
    score: int
    judge: str
    champion: str


def best_marks(marks: list[Mark], n: int) -> list[Mark]:
    return sorted(set(marks), reverse=True)[:n]
