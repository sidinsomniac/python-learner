import owl_post


def judges(attempts):
    tries = 0
    while tries < attempts:
        r = owl_post.get("/judges")
        if r.ok:
            return r.json()
        tries += 1
        if tries < attempts:
            owl_post.sleep(2)
    r.raise_for_status()
