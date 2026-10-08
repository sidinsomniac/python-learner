import logging
import owl_post

log = logging.getLogger("owlpost.client")


class FetchError(Exception):
    pass


def fetch_cup():
    try:
        response = owl_post.get("/cup")
        response.raise_for_status()
        record = response.json()
    except (owl_post.OwlPostError, ValueError) as err:
        log.exception("cup fetch failed")
        raise FetchError("could not fetch the cup") from err
    if "portkey_destination" in record:
        log.critical("portkey destination set: %s", record["portkey_destination"])
    return record
