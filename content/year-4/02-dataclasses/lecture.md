# Lesson 2: Dataclasses, Enums and Type Hints

Last lesson you hand-wrote `__init__`, `__repr__` and `__eq__`. For classes
that mostly **hold data**, that's boilerplate, and Python can write it for you.

## `@dataclass`

```python
from dataclasses import dataclass

@dataclass
class Broom:
    model: str
    speed: int
    owner: str = "school"

nimbus = Broom("Nimbus 2000", 90)
print(nimbus)
print(nimbus == Broom("Nimbus 2000", 90))
print(nimbus.owner)
```

The `@dataclass` line is a **decorator**: it takes the class and adds methods
to it. From the annotated fields it writes:

- `__init__(self, model, speed, owner="school")`, in the order the fields are listed;
- `__repr__`, showing every field by name;
- `__eq__`, comparing every field.

Fields with defaults must come after fields without, just like function
parameters.

```checkpoint
q: "What does `print(Broom(\"Comet\", 70))` show?"
options: ["<__main__.Broom object at 0x...>", "Broom(model='Comet', speed=70, owner='school')", "Comet 70 school"]
answer: 1
why: The dataclass writes a __repr__ that names every field, defaults included.
```

## Lists in dataclasses: `field(default_factory=...)`

A list default would be shared by every object (last lesson's trap), so
dataclasses refuse `= []` outright. Ask for a fresh one each time instead:

```python
from dataclasses import dataclass, field

@dataclass
class Trunk:
    owner: str
    items: list[str] = field(default_factory=list)

a = Trunk("Ron")
b = Trunk("Ginny")
a.items.append("Scabbers")
print(a.items, b.items)
```

## `frozen` and `order`

```python
from dataclasses import dataclass

@dataclass(frozen=True, order=True)
class Time:
    hour: int
    minute: int

times = [Time(15, 3), Time(9, 30), Time(15, 0)]
print(sorted(times))
print(Time(15, 3) in {Time(15, 3)})
```

- `frozen=True` makes objects read-only: assigning to a field raises
  `FrozenInstanceError`. Frozen objects are **hashable**, so they work in sets
  and as dict keys.
- `order=True` adds `<`, `>` and friends, comparing the fields **in order**,
  like tuples: hour first, then minute.

```checkpoint
q: "With `order=True`, how are two objects compared?"
options: ["By their repr text", "Field by field, in the order they're declared - like tuples", "By when they were created"]
answer: 1
why: The generated comparisons treat the fields as a tuple, first field first.
```

## Enums: a fixed set of named values

When a value must be one of a few choices, a string invites typos
(`"owlrey"`). An `Enum` names the choices:

```python
from enum import Enum

class House(Enum):
    GRYFFINDOR = "gryffindor"
    HUFFLEPUFF = "hufflepuff"

h = House("hufflepuff")
print(h, h.value, h.name)
print(h is House.HUFFLEPUFF)
print([member.value for member in House])
```

- `House("hufflepuff")` looks a member up **by value**, and raises
  `ValueError` for a value that isn't there. Free validation.
- Compare members with `is` or `==`; each member exists exactly once.

## Type hints

The `: str` and `: int` in a dataclass are **type hints**. You can put them on
functions too:

```python
from typing import Optional

def find_owner(brooms: list[str], owners: dict[str, str], model: str) -> Optional[str]:
    if model not in brooms:
        return None
    return owners.get(model)

print(find_owner(["Comet"], {"Comet": "Oliver"}, "Comet"))
```

- `list[str]`, `dict[str, int]`, `tuple[int, int]` describe containers.
- `Optional[str]` (or `str | None`) means "a string, or None".
- `-> type` gives the return type.

**Unlike TypeScript, Python does not check hints when the program runs.**
They're for readers, editors and tools like mypy. Passing an `int` where a hint
says `str` runs happily, and maybe fails later.

```checkpoint
q: "`def f(x: int): return x * 2` - what does `f(\"ab\")` do?"
options: ["Raises TypeError because of the hint", "Returns 'abab' - hints aren't checked at run time", "Returns None"]
answer: 1
why: Hints are documentation for people and tools; Python runs the function exactly as written.
```
