import owl_post

ATTEMPTS = 4


def fetch_page(page):
    delay = 1
    for attempt in range(ATTEMPTS):
        response = owl_post.get("/maze", params={"page": page})
        if response.status_code == 200:
            return response.json()
        if attempt == ATTEMPTS - 1:
            response.raise_for_status()
        if response.status_code == 429:
            owl_post.sleep(int(response.headers.get("retry-after", "1")))
        else:
            owl_post.sleep(delay)
            delay *= 2
    return None


def load_maze():
    rows = []
    page = 1
    while page is not None:
        body = fetch_page(page)
        rows.extend(body["rows"])
        page = body["next"]
    if len({len(row) for row in rows}) > 1:
        raise ValueError("the maze is torn")
    return rows
