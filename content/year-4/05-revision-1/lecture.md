# Revision I: objects, dataclasses and hashing

Three mixed challenges on Lessons 1-3.

```checkpoint
q: Where should a list that belongs to each object be created?
options: ["In the class body", "In __init__, on self", "As a default argument of __init__, = []"]
answer: 1
why: The class body and a default argument are both evaluated once and shared. __init__ runs for every object.
```

```checkpoint
q: Which dataclass option makes objects usable in a set?
options: ["order=True", "frozen=True", "repr=True"]
answer: 1
why: Only frozen dataclasses get a hash, because their fields can't change.
```

```checkpoint
q: "`Counter([\"b\", \"a\", \"b\", \"a\"]).most_common(1)` - which letter does it choose?"
options: ["a, because it's first alphabetically", "b, because it appeared first", "It raises an error on a tie"]
answer: 1
why: most_common breaks ties by first appearance. When a spec says alphabetical, sort it yourself.
```

**Tip:** when a bug "leaks" between objects, look for anything created once
and shared: a class attribute, a default argument, or one list put in two places.
