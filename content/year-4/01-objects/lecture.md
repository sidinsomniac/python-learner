# Lesson 1: Objects for TypeScript Developers

You already know objects from TypeScript. Python's classes will feel familiar,
with a few sharp differences. This lesson is about those differences.

## A class, an object, and `self`

```python
class Owl:
    def __init__(self, name, speed):
        self.name = name
        self.speed = speed
        self.deliveries = []

    def deliver(self, parcel):
        self.deliveries.append(parcel)
        return len(self.deliveries)

hedwig = Owl("Hedwig", 40)
print(hedwig.name, hedwig.speed)
print(hedwig.deliver("letter"))
print(hedwig.deliveries)
```

- `class Owl:` defines the class. No `new`: you call it like a function, `Owl("Hedwig", 40)`.
- `__init__` is the constructor. It runs when the object is made.
- `self` is the object itself. Python passes it **explicitly** as the first
  parameter of every method. It's TypeScript's `this`, but written out.
- Attributes are created simply by assigning to `self.something`. There's no
  field declaration needed (type hints come next lesson).

```checkpoint
q: "In `hedwig.deliver(\"letter\")`, what is `self` inside `deliver`?"
options: ["The class Owl", "The object hedwig", "The string \"letter\"", "Nothing - Python has no this"]
answer: 1
why: Python passes the object the method was called on as the first argument, which we name self.
```

## No `this` surprises

In JavaScript, `const f = obj.method; f()` loses `this`. In Python a method
taken from an object stays **bound** to it:

```python
errol = Owl("Errol", 5)
send = errol.deliver
send("parcel")
send("another")
print(errol.deliveries)
```

## No `private` - just a polite underscore

Python has no `private` keyword. A leading underscore means "internal, please
don't touch", and everyone respects it, but nothing enforces it:

```python
class Vault:
    def __init__(self, galleons):
        self._galleons = galleons   # internal by convention

    def balance(self):
        return self._galleons

v = Vault(100)
print(v.balance())
print(v._galleons)   # allowed, but rude
```

## The trap: class attributes are shared

Anything written **directly in the class body** belongs to the class, and
every object shares it. For a number that's harmless. For a list or dict,
it's a disaster: one container shared by everyone.

```python
class Broom:
    repairs = []            # ONE list, owned by the class

    def __init__(self, model):
        self.model = model

    def repair(self, note):
        self.repairs.append(note)

a = Broom("Nimbus")
b = Broom("Comet")
a.repair("bristles")
print(b.repairs)            # ['bristles'] - b never had a repair!
```

The fix is the same idea as the mutable default argument from Year 2: create
the container **inside `__init__`**, so each object gets its own.

```checkpoint
q: "Why did `b.repairs` show a repair that was made to `a`?"
options: ["append copies the list", "Both objects read the one list stored on the class", "Python caches objects with the same type"]
answer: 1
why: A list in the class body is created once, when the class is defined. Every object that reads self.repairs finds that same list.
```

## Printing and comparing objects

By default an object prints as `<__main__.Owl object at 0x...>`, and two
objects are only `==` if they're the very same object. Two "magic" methods
fix that:

```python
class Wand:
    def __init__(self, wood, core):
        self.wood = wood
        self.core = core

    def __repr__(self):
        return f"Wand({self.wood!r}, {self.core!r})"

    def __eq__(self, other):
        if not isinstance(other, Wand):
            return NotImplemented
        return self.wood == other.wood and self.core == other.core

print(Wand("holly", "phoenix"))
print(Wand("holly", "phoenix") == Wand("holly", "phoenix"))
print(Wand("holly", "phoenix") in [Wand("yew", "phoenix"), Wand("holly", "phoenix")])
```

- `__repr__` returns the text shown when the object is printed (or shown in a list).
  The convention is to make it look like the code that would rebuild the object.
- `__eq__` decides `==`, and therefore `in` and `.count()` too. Returning
  `NotImplemented` for other types lets Python say "not equal" politely
  instead of crashing.

## Duck typing

Python doesn't check *types* when you call a method; it checks whether the
method **exists**. If it quacks, it's a duck:

```python
class Duck:
    def speak(self):
        return "Quack"

class Peeves:
    def speak(self):
        return "Wheee!"

for thing in [Duck(), Peeves()]:
    print(thing.speak())
```

Like TypeScript's structural typing, but checked at run time, only when the
line actually runs.

```checkpoint
q: "What happens if you call `.speak()` on an object whose class has no speak method?"
options: ["Nothing", "An AttributeError, when that line runs", "A TypeError before the program starts"]
answer: 1
why: Python only looks for the method at the moment you call it, and raises AttributeError if it isn't there.
```
