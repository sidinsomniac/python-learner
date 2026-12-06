# Lesson 14: Designing a Small Service

You now have every piece of a real service: typed data (dataclasses),
validation (Lesson 4), a client (Lesson 9), errors and logs (Lesson 11). This
lesson is about putting them together so that each piece has **one job**.

## One job per piece

| Piece | Its job | It knows nothing about |
|---|---|---|
| **Data layer** (a store) | keep records, answer questions about them | HTTP, JSON |
| **Client** | talk to the outside world | what the data means |
| **Service** | validate, decide, combine | where the data is stored, how HTTP works |

Pieces that don't know about each other can be tested, replaced and
understood one at a time.

## A data layer

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Delivery:
    owl: str
    parcel: str

class DeliveryStore:
    def __init__(self):
        self._items: list[Delivery] = []

    def add(self, delivery: Delivery) -> None:
        self._items.append(delivery)

    def by_owl(self, owl: str) -> list[Delivery]:
        return [d for d in self._items if d.owl == owl]

store = DeliveryStore()
store.add(Delivery("Hedwig", "letter"))
print(store.by_owl("Hedwig"))
```

The rest of the program never touches `_items` directly; it asks the store.

## Pass the client in

If a service creates its own client inside, you can't test it without the
real service. Instead, **pass the client in** (this is called *dependency
injection*). Thanks to duck typing, any object with the right method will do,
including a fake one in a test:

```python
class FakeClient:
    def get_json(self, path):
        return [{"owl": "Pig", "parcel": "socks"}]

class Owlery:
    def __init__(self, client):
        self.client = client

    def parcels(self):
        return [entry["parcel"] for entry in self.client.get_json("/deliveries")]

print(Owlery(FakeClient()).parcels())
```

```checkpoint
q: Why does `Owlery` take its client as a parameter instead of making one?
options: ["Python requires it", "So tests (or a different service) can hand it any object with get_json - a fake one included", "It's faster"]
answer: 1
why: The Owlery only needs 'something with get_json'. Passing it in makes the class easy to test and to reuse.
```

## Validate at the edge

Data from outside is checked **once**, where it enters, and turned into
typed records. Everything inside can then trust it. Invalid entries are
skipped (and logged), not allowed to leak in.

## Comparing two systems

When two systems should agree, compare them **by key**: build a dict for
each, then walk every key in either. A key in only one side is a
disagreement too:

```python
ours = {"a": 1, "b": 2}
theirs = {"b": 3, "c": 4}
for key in sorted(ours.keys() | theirs.keys()):
    if ours.get(key) != theirs.get(key):
        print(key, ours.get(key), theirs.get(key))
```

`ours.keys() | theirs.keys()` is the union of both sets of keys.
