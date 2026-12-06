import owl_post

ATTEMPTS = 3


def fetch_one(name):
    for attempt in range(ATTEMPTS):
        response = owl_post.get("/champions/" + name.lower())
        if response.status_code == 200:
            return response.json()
        if response.status_code == 404:
            return None
        if attempt < ATTEMPTS - 1:
            if response.status_code == 429:
                owl_post.sleep(int(response.headers.get("retry-after", "1")))
            else:
                owl_post.sleep(1)
    return "unavailable"


def fetch_all(names):
    return {name: fetch_one(name) for name in names}
