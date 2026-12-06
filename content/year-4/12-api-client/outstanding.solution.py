import copy
import owl_post


class CachingClient:
    def __init__(self, ttl):
        self.ttl = ttl
        self._memory = {}
        self._hits = 0
        self._misses = 0

    def get_json(self, path):
        now = owl_post.now()
        if path in self._memory and now - self._memory[path][0] < self.ttl:
            self._hits += 1
            return copy.deepcopy(self._memory[path][1])
        self._misses += 1
        response = owl_post.get(path)
        if response.status_code != 200:
            response.raise_for_status()
        body = response.json()
        self._memory[path] = (now, copy.deepcopy(body))
        return body

    def stats(self):
        return {"hits": self._hits, "misses": self._misses}
