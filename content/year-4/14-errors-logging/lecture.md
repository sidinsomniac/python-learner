# Lesson 11: Errors and Logging in Services

Year 3 taught you to catch and raise errors. A **service** has two more
jobs: errors must carry enough information to act on, and every failure
must leave a trace someone can read later.

## Your own exception classes

An exception is a class. Make your own by inheriting from `Exception` (or a
more specific error), and give it attributes callers can use:

```python
class OwlLost(Exception):
    def __init__(self, owl, last_seen):
        super().__init__(f"{owl} was last seen at {last_seen}")
        self.owl = owl
        self.last_seen = last_seen

try:
    raise OwlLost("Errol", "the Burrow")
except OwlLost as err:
    print(err)
    print(err.owl, "|", err.last_seen)
```

`super().__init__(message)` sets the message that `str(err)` shows. Catching
your own class means you never accidentally catch someone else's error.

## Keep the cause: `raise ... from`

When you turn a low-level error into your own, chain them, so the original
is never lost:

```python
class DeliveryFailed(Exception):
    pass

def deliver(parcel):
    try:
        return int(parcel["weight"])
    except (KeyError, ValueError) as err:
        raise DeliveryFailed(f"can't weigh {parcel!r}") from err

try:
    deliver({"weight": "heavy"})
except DeliveryFailed as err:
    print(err)
    print("because:", repr(err.__cause__))
```

`err.__cause__` is the original error, and tracebacks show both ("The above
exception was the direct cause of...").

```checkpoint
q: "What does `raise NewError(...) from err` add?"
options: ["It hides err", "It stores err as the new error's __cause__, so the original isn't lost", "It retries the code"]
answer: 1
why: Chaining keeps the full story. The caller sees your clear error, and whoever debugs it can still see what really happened.
```

## Logging, not printing

`print` writes to the screen and is gone. The `logging` module writes
**records** with a **level** and a **name**, and the application decides where
they go (a file, a dashboard, nowhere):

```python
import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s %(name)s: %(message)s", force=True)
log = logging.getLogger("owlery")

log.debug("too detailed to show at INFO")
log.info("owl %s sent to %s", "Hedwig", "London")
log.warning("owl %s is late", "Errol")
log.error("owl %s lost", "Pig")
```

- Levels, from least to most serious: `DEBUG`, `INFO`, `WARNING`, `ERROR`, `CRITICAL`.
- One logger per module or component: `logging.getLogger("owlpost.client")`.
- Pass values as arguments (`"owl %s", name`) rather than building the string yourself.

Inside an `except` block, `log.exception("...")` logs at ERROR **and** includes
the traceback:

```python
import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s", force=True)
log = logging.getLogger("demo")
try:
    1 / 0
except ZeroDivisionError:
    log.exception("sums went wrong")
```

## Never swallow an error

```python
try:
    risky()
except Exception:
    pass          # the most dangerous two lines in a service
```

If you truly must carry on, at least **log** it. Usually you should log it
**and** re-raise, or raise your own error `from` it.

## Errors at a service's edge

A service turns errors into **responses**. Known problems become clear,
specific answers (`404`, `422`), and unexpected ones become a generic `500`
**without leaking internals**: the stack trace goes in the log, not to the
caller.

```checkpoint
q: "An unexpected KeyError happens deep in a service. What should the caller see?"
options: ["The full traceback, to help them debug", "A generic 500 error payload - with the details logged privately", "Nothing - return 200 with empty data"]
answer: 1
why: Internals can leak secrets and confuse callers. Log the details for yourself; give the caller a clean, honest error.
```
