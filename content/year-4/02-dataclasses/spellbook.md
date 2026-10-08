# Dataclasses, enums and hints

- `@dataclass` on a class with annotated fields writes `__init__`, `__repr__` and `__eq__` for you.
- Defaults after non-defaults. Lists: `items: list[str] = field(default_factory=list)`, never `= []`.
- `@dataclass(frozen=True)`: read-only and hashable (sets, dict keys). `order=True`: compares fields in order, like tuples.
- `class Room(Enum): OWLERY = "owlery"`. `Room("owlery")` looks up by value (ValueError if missing); `.name`, `.value`; loop over the class.
- Hints: `list[str]`, `dict[str, int]`, `Optional[str]`, `-> int`. **Not checked at run time.**
