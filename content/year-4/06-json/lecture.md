# Lesson 4: JSON Payloads

Services talk in **JSON**. You know it from JavaScript, and Python's `json`
module maps it onto things you already have:

| JSON | Python |
|---|---|
| object `{}` | `dict` |
| array `[]` | `list` |
| string | `str` |
| number | `int` or `float` |
| `true` / `false` | `True` / `False` |
| `null` | `None` |

## Text in, data out: `json.loads`

```python
import json

text = '{"champion": "Fleur", "scores": [7, 9], "finished": true, "notes": null}'
data = json.loads(text)
print(data["champion"], data["scores"][1], data["finished"], data["notes"])
print(type(data))
```

`loads` (load from a **s**tring) raises `json.JSONDecodeError`, which is a kind
of `ValueError`, if the text isn't valid JSON:

```python
import json

for text in ['{"ok": 1}', "{'single': 'quotes'}", "{\"trailing\": 1,}"]:
    try:
        print(json.loads(text))
    except json.JSONDecodeError as err:
        print("not JSON:", err.msg)
```

JSON needs **double quotes** and no trailing commas, which is stricter than a
JavaScript object literal.

## Data in, text out: `json.dumps`

```python
import json

board = {"task": 1, "leader": "Krum", "scores": {"Krum": 40, "Cedric": 38}}
print(json.dumps(board))
print(json.dumps(board, sort_keys=True, indent=2))
```

`sort_keys=True` makes the output stable whatever order the dict was built in,
which is exactly what you want when comparing payloads or writing tests.

```checkpoint
q: "What does `json.dumps({\"ok\": True, \"x\": None})` give?"
options: ["'{\"ok\": True, \"x\": None}'", "'{\"ok\": true, \"x\": null}'", "'{ok: true, x: null}'"]
answer: 1
why: dumps writes JSON, so Python's True and None become true and null, and keys keep their double quotes.
```

## Never trust a payload

Data from outside can be missing fields, have the wrong types, or both. Check
each promise the payload makes, and say *which* one it broke:

```python
def read_owl(entry):
    if "name" not in entry:
        return "no name"
    speed = entry.get("speed")
    if isinstance(speed, bool) or not isinstance(speed, (int, float)):
        return f"speed should be a number, got {speed!r}"
    return f"{entry['name']} flies at {speed}"

for entry in [{"name": "Hedwig", "speed": 40}, {"speed": 3}, {"name": "Errol", "speed": "slow"}]:
    print(read_owl(entry))
```

Two traps worth remembering:
- `isinstance(True, int)` is **True** in Python, because `bool` is a kind of
  `int`. Check for `bool` first if a number must really be a number.
- `entry.get("x")` can't tell a missing key from a `null` value. Use
  `"x" in entry` when that difference matters.

```checkpoint
q: "`isinstance(False, int)` is..."
options: ["False - a bool isn't an int", "True - bool is a subclass of int", "An error"]
answer: 1
why: In Python, True and False are the integers 1 and 0 with a different name, so bool is a kind of int.
```

## From JSON to typed objects

Once a payload is checked, turn it into a dataclass, so the rest of your code
works with named, typed fields instead of string keys:

```python
import json
from dataclasses import dataclass, asdict

@dataclass
class Owl:
    name: str
    speed: int

owls = [Owl(**entry) for entry in json.loads('[{"name": "Pig", "speed": 12}]')]
print(owls)
print(json.dumps([asdict(o) for o in owls]))
```

`Owl(**entry)` passes the dict's keys as named arguments, and `asdict` turns
a dataclass back into a dict, ready for `json.dumps`.
