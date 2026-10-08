import owl_post


def points_of(name):
    response = owl_post.get("/champions/" + name.lower())
    if response.status_code == 404:
        raise KeyError(name)
    response.raise_for_status()
    points = response.json().get("points")
    if isinstance(points, bool) or not isinstance(points, int):
        raise ValueError(f"{name}'s points aren't a whole number: {points!r}")
    return points
