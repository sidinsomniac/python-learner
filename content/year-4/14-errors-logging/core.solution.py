import logging
import owl_post

log = logging.getLogger("scoreboard")


class ScoreError(Exception):
    pass


def handle(action, *args):
    try:
        return 200, {"data": action(*args)}
    except ScoreError as err:
        log.warning("rejected score: %s", err)
        return 422, {"error": "invalid_score", "detail": str(err)}
    except KeyError as err:
        log.warning("missing record: %s", err.args[0])
        return 404, {"error": "not_found", "detail": f"no such record: {err.args[0]}"}
    except owl_post.OwlPostError as err:
        log.warning("owl post failed: %s", err)
        return 502, {"error": "upstream_failed", "detail": "the Owl Post service failed"}
    except Exception:
        log.exception("unexpected error in %s", getattr(action, "__name__", "action"))
        return 500, {"error": "internal", "detail": "something went wrong"}
