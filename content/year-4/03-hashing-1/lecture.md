# Lesson 3, Part 1: Hashing Patterns

Interviewers love one question above all: *"Can you do it in one pass?"*
Usually the answer is a **dict** or a **set**, remembering what you've seen so
each new item is one look-up, not another loop. You met this in Year 2.
This lesson is about **what can be a key**, and three patterns built on that.

## What can be a key?

Dict keys and set items must be **hashable**: their value can't change. Strings,
numbers and **tuples** (of hashable things) are fine. Lists, dicts and sets are not:

```python
seats = {}
seats[(3, "B")] = "Cedric"      # a tuple: row 3, seat B
print(seats[(3, "B")])
try:
    seats[[3, "B"]] = "Fleur"   # a list
except TypeError as err:
    print("TypeError:", err)
```

That's why a tuple is the classic way to make a key out of *several* things.

```checkpoint
q: Which of these can be a dictionary key?
options: ["[1, 2]", "(1, 2)", "{1, 2}"]
answer: 1
why: Tuples can't change, so they're hashable. Lists and sets can change, so they can't be keys.
```

## Pattern 1: a two-way map

To check that one thing **consistently** stands for another, remember the
pairing both ways. Here: does each house always sit at one table, and each
table hold one house?

```python
def consistent(houses, tables):
    house_to_table = {}
    table_to_house = {}
    for house, table in zip(houses, tables):
        if house_to_table.setdefault(house, table) != table:
            return False
        if table_to_house.setdefault(table, house) != house:
            return False
    return True

print(consistent(["G", "S", "G"], [1, 2, 1]))
print(consistent(["G", "S"], [1, 1]))
```

Without the second dict, two houses could share one table unnoticed.

## Pattern 2: group by a key, with `defaultdict(list)`

`collections.defaultdict(list)` is a dict that makes an empty list the first
time you touch a missing key, so grouping needs no `if key not in`:

```python
from collections import defaultdict

by_length = defaultdict(list)
for spell in ["lumos", "nox", "accio", "reparo"]:
    by_length[len(spell)].append(spell)
print(dict(by_length))
```

The art is choosing the **key**: everything that should end up together must
produce the same key. Grouping words by their *sorted letters* (as a tuple, or
a joined string) is a classic:

```python
print(tuple(sorted("stone")), tuple(sorted("notes")))
```

```checkpoint
q: "`d = defaultdict(list)`. What does `d[\"x\"].append(1)` do when \"x\" is missing?"
options: ["KeyError", "Creates d[\"x\"] as an empty list, then appends 1", "Appends to a temporary list that's thrown away"]
answer: 1
why: A defaultdict calls its factory (here list) to create the missing value, stores it, then hands it back.
```

## Pattern 3: only remember a window

Sometimes "seen before" only counts if it was **recent**. Keep a set of the
last `k` items: add the new one, and drop the one that falls out of range.

```python
def recent_repeat(owls, k):
    window = set()
    for i, owl in enumerate(owls):
        if owl in window:
            return owl
        window.add(owl)
        if i >= k:
            window.discard(owls[i - k])
    return None

print(recent_repeat(["Hedwig", "Errol", "Pig", "Hedwig"], 2))
print(recent_repeat(["Hedwig", "Errol", "Pig", "Hedwig"], 3))
```

The set never holds more than `k` items, however long the list: **O(n) time,
O(k) memory**.
