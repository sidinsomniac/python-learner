import owl_post


def fetch_record(name):
    response = owl_post.get("/champions/" + name.lower())
    if response.status_code == 200:
        return response.json()
    return None
