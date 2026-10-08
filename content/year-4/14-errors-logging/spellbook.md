# Errors and logging

- Custom errors: `class ScoreError(Exception)`, call `super().__init__(message)`, store useful attributes.
- Convert and chain: `raise MyError("...") from err`; the original is `err.__cause__`.
- `log = logging.getLogger("name")`; `log.info("x %s", value)`; levels DEBUG < INFO < WARNING < ERROR < CRITICAL.
- In `except`: `log.exception("...")` logs ERROR with the traceback.
- Never `except: pass`. Log it, and re-raise or raise your own error from it.
- At a service's edge: known errors → specific status codes; unexpected → generic 500, details only in the log.
