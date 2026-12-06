import owl_post


def all_scores():
    scores = []
    page = 1
    while page is not None:
        body = owl_post.get("/scores", params={"page": page}).json()
        scores.extend(body["scores"])
        page = body["next"]
    return scores
