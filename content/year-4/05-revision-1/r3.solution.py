from collections import Counter


def per_judge(marks):
    totals = {}
    for judge, champion, score in marks:
        champions = totals.setdefault(judge, {})
        champions[champion] = champions.get(champion, 0) + score
    return totals


def suspicious(marks):
    pairs = Counter((judge, champion) for judge, champion, _ in marks)
    return sorted({judge for (judge, _), n in pairs.items() if n > 1})
