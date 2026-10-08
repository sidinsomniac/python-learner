import owl_post


class OwlClient:
    def __init__(self, attempts=4):
        self.attempts = attempts

    def get_json(self, path, params=None):
        delay = 1
        for attempt in range(self.attempts):
            response = owl_post.get(path, params=params)
            if response.status_code == 200:
                return response.json()
            if response.status_code == 404:
                raise KeyError(path)
            if attempt == self.attempts - 1:
                response.raise_for_status()
            if response.status_code == 429:
                owl_post.sleep(int(response.headers.get("retry-after", "1")))
            else:
                owl_post.sleep(delay)
                delay *= 2
        return None

    def all_pages(self, path, key):
        items = []
        page = 1
        while page is not None:
            body = self.get_json(path, params={"page": page})
            items.extend(body[key])
            page = body["next"]
        return items
