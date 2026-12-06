import owl_post


def submit_mark(judge, champion, score):
    response = owl_post.post("/marks", json={"champion": champion, "score": score}, headers={"X-Judge": judge})
    if response.status_code == 400:
        raise ValueError(response.json()["error"])
    if response.status_code != 201:
        response.raise_for_status()
    mark_id = response.json()["id"]
    stored = owl_post.get(f"/marks/{mark_id}").json()["score"]
    if stored != score:
        raise RuntimeError(f"mark {mark_id} changed in transit: sent {score}, stored {stored}")
    return mark_id
