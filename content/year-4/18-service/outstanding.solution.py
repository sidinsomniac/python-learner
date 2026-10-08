def disagreements(ours, theirs):
    our_scores = {mark["id"]: mark["score"] for mark in ours}
    their_scores = {mark["id"]: mark["score"] for mark in theirs}
    found = []
    for mark_id in sorted(our_scores.keys() | their_scores.keys()):
        a, b = our_scores.get(mark_id), their_scores.get(mark_id)
        if a != b:
            found.append((mark_id, a, b))
    return found
