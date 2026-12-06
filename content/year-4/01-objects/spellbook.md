# Classes and objects

- `class Name:` then `def __init__(self, ...):` sets up each object: `self.x = ...`.
- Make an object by calling the class: `Name(...)`. No `new`.
- Every method takes `self` first. It's `this`, written out. Methods stay bound: `f = obj.method` still works.
- No `private`: `_name` means "internal" by convention only.
- **A list or dict in the class body is shared by every object.** Create it in `__init__` instead.
- `__repr__` controls how an object prints; `__eq__` controls `==`, `in` and `.count()`. Return `NotImplemented` for other types.
- Duck typing: Python only checks that a method exists when you call it.
